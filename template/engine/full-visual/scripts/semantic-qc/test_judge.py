import io
import json
import os
import tempfile
import unittest
import urllib.error
import subprocess
import shutil
import base64
from pathlib import Path
from unittest.mock import patch
from capture import collect
from cache import digest, write_json
from report import classify
from provider import evaluate, Unavailable
from prompts import compile_checks
import judge

class SemanticTests(unittest.TestCase):
    def test_collect_and_scope(self):
        with tempfile.TemporaryDirectory() as tmp:
            base = Path(tmp)
            (base / "script.txt").write_text("hello")
            blocks, names, kinds = collect(base, ["script.txt"], "context")
            self.assertEqual(names, ["script.txt"])
            self.assertEqual(kinds, {"text"})
            self.assertIn("hello", blocks[1]["text"])
            with self.assertRaises(ValueError):
                collect(base, ["../outside.txt"], "")

    def test_classification(self):
        rubric = [{"id": "a", "question": "clear?"}]
        config = {"pass_probability": .8, "fail_probability": .2, "min_confidence": .8}
        for p, c, expected in [(.95,.95,"PASS"),(.05,.95,"REVISE"),(.8,.5,"REVIEW"),(.5,.9,"REVIEW")]:
            self.assertEqual(classify({"a":{"probability_yes":p,"confidence":c}}, rubric, config)[0], expected)

    def test_provider_contract(self):
        data = {"answers":{"a":{"type":"noul","noul":.9,"confidence":.9}}}
        with patch("provider.urllib.request.urlopen", return_value=io.BytesIO(json.dumps(data).encode())) as request:
            answer = evaluate("test-key", "gemini-decision-1", [{"type":"text","text":"hello"}],
                              {"a":{"type":"noul","instructions":"clear?"}})
            self.assertEqual(answer["a"]["probability_yes"], .9)
            sent = request.call_args.args[0]
            self.assertEqual(json.loads(sent.data)["model"], "gemini-decision-1")
            self.assertEqual(sent.get_header("X-goog-api-key"), "test-key")

    def test_cache_and_cli(self):
        with tempfile.TemporaryDirectory() as tmp:
            project = Path(tmp)
            base = project / "videos" / "demo"
            (base / "assets").mkdir(parents=True)
            (base / "assets/_sheet.jpg").write_bytes(b"demo")
            with patch.object(judge, "PROJECT", project), patch.dict(os.environ, {"GEMINI_API_KEY":"fake"}):
                with patch("judge.evaluate", side_effect=lambda key, model, blocks, questions:
                           {k: {"probability_yes":.9,"confidence":.9} for k in questions}) as api:
                    self.assertEqual(judge.main(["demo","--stage","4","--dry-run"]), 0)
                    api.assert_not_called()
                    self.assertEqual(judge.main(["demo","--stage","4"]), 0)
                    self.assertEqual(judge.main(["demo","--stage","4"]), 0)
                    self.assertEqual(api.call_count, 1)
                    report = json.loads((base / "scratch/semantic-qc/reels/assets.json").read_text())
                    self.assertTrue(report["cached"])
                    self.assertEqual(report["status"], "PASS")
                    self.assertEqual(judge.main(["demo","--stage","4","--refresh"]), 0)
                    self.assertEqual(api.call_count, 2)

    def test_visual_scope(self):
        with patch("judge.evaluate") as api, patch("judge.collect") as read:
            for stage in (1, 2, 3, 6):
                self.assertEqual(judge.main(["demo", "--stage", str(stage)]), 0)
            api.assert_not_called()
            read.assert_not_called()

    def test_rubric_contract(self):
        for stage in ("composition", "assets"):
            rows = json.loads((judge.HERE / "rubrics" / f"{stage}.json").read_text())
            _, full = compile_checks(rows, {"video", "image", "text"}, "demo", True)
            self.assertEqual(len(full), len(rows))
            for q in full.values():
                self.assertEqual(q["type"], "noul")
                self.assertIn("\nYA:", q["instructions"])
                self.assertIn("\nTIDAK:", q["instructions"])
            with self.assertRaises(ValueError):
                compile_checks(rows + rows, {"image"}, "", False)
        rows = json.loads((judge.HERE / "rubrics/composition.json").read_text())
        _, still = compile_checks(rows, {"image"}, "", False)
        _, video = compile_checks(rows, {"video"}, "action", True)
        self.assertEqual(set(video) - set(still), {"motion","continuity","legibility","intent"})
        self.assertTrue(set(still) <= set(video))
        self.assertNotIn("audio", video)

    def test_unavailable_skips_without_caching(self):
        with tempfile.TemporaryDirectory() as tmp:
            base = Path(tmp) / "videos/demo"
            base.mkdir(parents=True)
            (base / "frame.jpg").write_bytes(b"frame")
            out = base / "scratch/semantic-qc/reels"
            args = ["demo", "--input", "frame.jpg"]
            with patch.object(judge, "PROJECT", Path(tmp)), patch.dict(os.environ, {}, clear=True):
                with patch("provider.urllib.request.urlopen") as request:
                    self.assertEqual(judge.main(args), 0)
                    request.assert_not_called()
                    os.environ["GEMINI_API_KEY"] = "fake-secret"
                    for err in (TimeoutError("fake-secret"), urllib.error.HTTPError(
                            "url", 429, "fake-secret", {}, None)):
                        request.side_effect = err
                        self.assertEqual(judge.main(args), 0)
                        report = (out / "composition.json").read_text()
                        self.assertNotIn("fake-secret", report)
                        self.assertEqual(json.loads(report)["status"], "SKIP")
                    self.assertFalse((out / ".cache").exists())
                    self.assertEqual(judge.main(["demo","--input","missing.png"]), 2)

    def test_reject_bad_answers(self):
        with patch("provider.urllib.request.urlopen", return_value=io.BytesIO(b'{"answers":{}}')):
            with self.assertRaises(Unavailable):
                evaluate("key","model",[],{"a":{}})

    @unittest.skipUnless(shutil.which("ffmpeg") and shutil.which("ffprobe"), "requires ffmpeg")
    def test_no_audio_upload(self):
        with tempfile.TemporaryDirectory() as tmp:
            base = Path(tmp)
            (base / "audio.wav").write_bytes(b"sound")
            with self.assertRaises(ValueError):
                collect(base, ["audio.wav"], "")
            subprocess.run(["ffmpeg", "-v","error","-f","lavfi","-i","color=s=64x64",
                            "-f","lavfi","-i","sine","-t","0.2",str(base/"clip.mp4")], check=True)
            blocks, _, kinds = collect(base, ["clip.mp4"], "")
            self.assertEqual(kinds, {"video"})
            sample = base / "sent.mp4"
            sample.write_bytes(base64.b64decode(blocks[-1]["data"]))
            streams = subprocess.check_output(["ffprobe","-v","error","-show_entries",
                "stream=codec_type","-of","csv=p=0",str(sample)])
            self.assertEqual(streams.strip(), b"video")

if __name__ == "__main__":
    unittest.main()
