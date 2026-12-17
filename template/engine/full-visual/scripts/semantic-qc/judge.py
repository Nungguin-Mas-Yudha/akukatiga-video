#!/usr/bin/env python3
"""Advisory semantic QC. Explicit opt-in uploads; no key means SKIP."""
import argparse
import json
import os
import re
import sys
from pathlib import Path
from capture import collect
from cache import digest, write_json
from report import classify, markdown
from provider import evaluate, Unavailable
from prompts import build_context, compile_checks

HERE = Path(__file__).resolve().parent
PROJECT = HERE.parents[3]
STAGES = {4: "assets", 5: "composition", 7: "thumbnail"}
RUBRIC_MAP = {4: "assets", 5: "composition", 7: "composition"}
DEFAULTS = {4: ["plans/assets.md", "assets/_sheet.jpg"], 5: [], 7: ["cover.jpg"]}

def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("slug")
    parser.add_argument("--stage", type=int, choices=range(1, 8), default=5)
    parser.add_argument("--format", choices=("reels", "landscape"), default="reels")
    parser.add_argument("--scene", help="Scene ID for a scoped report")
    parser.add_argument("--input", action="append", default=[], help="Evidence path relative to video folder; repeat in chronological order")
    parser.add_argument("--context", default="", help="One factual sentence describing the intended visual action")
    parser.add_argument("--overlay", action="store_true", help="Check visible titles, captions or labels")
    parser.add_argument("--refresh", action="store_true", help="Ignore cached API answers")
    parser.add_argument("--dry-run", action="store_true", help="Validate evidence without uploading it")
    args = parser.parse_args(argv)
    if not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9_-]*", args.slug) or (args.scene and not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9_-]*", args.scene)):
        parser.error("Invalid slug or scene ID")
    if args.stage not in STAGES:
        print("SKIP: semantic QC applies only to assets (4), composition (5), and thumbnail (7)")
        return 0
    base = PROJECT / "videos" / args.slug
    if not base.is_dir():
        parser.error("Video folder not found")
    out = base / "scratch" / "semantic-qc" / args.format
    stem = STAGES[args.stage] + (f"-{args.scene}" if args.scene else "")

    def skip(reason):
        print(f"SKIP: {reason}")
        report = {"status": "SKIP", "stage": args.stage, "format": args.format,
                  "scene": args.scene, "reason": reason, "advisory": True, "checks": []}
        write_json(out / f"{stem}.json", report)
        (out / f"{stem}.md").write_text(f"# Semantic QC: SKIP\n\n{reason}\n", encoding="utf-8")
        return 0

    key = os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY")
    if not key:
        env = PROJECT / ".env.local"
        if env.is_file():
            for line in env.read_text(encoding="utf-8").splitlines():
                name, sep, value = line.partition("=")
                if sep and name.strip() in ("GEMINI_API_KEY", "GOOGLE_API_KEY"):
                    key = value.strip().strip(chr(34)).strip(chr(39))
                    if key:
                        break
    if not key and not args.dry_run:
        return skip("No Gemini API key configured")
    config = json.loads((HERE / "config.json").read_text())
    rubric = json.loads((HERE / "rubrics" / f"{RUBRIC_MAP[args.stage]}.json").read_text())
    defaults = [p for p in DEFAULTS[args.stage] if (base / p).is_file()]
    # Explicit inputs replace defaults: the operator knows exactly what will be sent.
    paths = args.input or defaults
    if not paths:
        parser.error("Provide --input evidence for this stage (no implicit media upload)")
    context = build_context(args.stage, args.format, args.scene, args.context)
    try:
        blocks, names, kinds = collect(base, paths, context)
        rubric, questions = compile_checks(rubric, kinds, args.context, args.overlay)
        fingerprint = digest({"version": 2, "model": config["model"], "input": blocks, "questions": questions})
        print("Evidence: " + ", ".join(names))
        if args.dry_run:
            print(context)
            for name, item in questions.items():
                print(f"[{name}] {item['instructions']}")
            print(f"DRY RUN: {len(questions)} checks, no upload, {fingerprint[:12]}")
            return 0
        cache = out / ".cache" / f"{fingerprint}.json"
        cached = cache.is_file() and not args.refresh
        if cached:
            answers = json.loads(cache.read_text())
        else:
            try:
                answers = evaluate(key, config["model"], blocks, questions)
            except Unavailable as exc:
                return skip(str(exc))
        verdict, rows = classify(answers, rubric, config)
        if not cached:
            write_json(cache, answers)
        report = {"status": verdict, "model": config["model"], "stage": args.stage, "format": args.format,
                  "scene": args.scene, "evidence": names, "fingerprint": fingerprint, "cached": cached,
                  "checks": rows, "advisory": True}
        write_json(out / f"{stem}.json", report)
        (out / f"{stem}.md").write_text(markdown(report), encoding="utf-8")
        print(f"{verdict} (advisory): {out / (stem + '.md')}")
        return 0
    except Exception as exc:
        # Never echo provider exception bodies: they may contain request data or credentials.
        if isinstance(exc, (ValueError, FileNotFoundError)) and not isinstance(exc, json.JSONDecodeError):
            print("Semantic QC could not evaluate evidence; check paths, size, rubric and response.", file=sys.stderr)
        else:
            print(f"Local QC error ({type(exc).__name__}); check evidence, ffmpeg or report files.", file=sys.stderr)
        return 2

if __name__ == "__main__":
    sys.exit(main())
