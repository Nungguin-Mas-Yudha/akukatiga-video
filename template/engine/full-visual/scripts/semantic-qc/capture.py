"""Build explicitly selected evidence, never crawl or send a project directory."""
import base64
import subprocess
import tempfile
from pathlib import Path

MEDIA = {".png": ("image", "image/png"), ".jpg": ("image", "image/jpeg"),
         ".jpeg": ("image", "image/jpeg"), ".webp": ("image", "image/webp"),
         ".mp4": ("video", "video/mp4")}
TEXT = {".txt", ".md", ".json"}
MAX_BYTES = 12 * 1024 * 1024

def silent_video(path):
    # Only the first video stream goes into the request, even for a muxed master.
    with tempfile.TemporaryDirectory() as tmp:
        target = Path(tmp) / "visual.mp4"
        subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", str(path),
                        "-map", "0:v:0", "-c:v", "copy", "-an", "-sn", "-dn",
                        "-map_metadata", "-1", "-map_chapters", "-1", str(target)],
                       check=True, timeout=30, stderr=subprocess.PIPE)
        return target.read_bytes()


def collect(base, paths, context):
    blocks = [{"type": "text", "text": context}]
    names, kinds, total = [], set(), 0
    for path in paths:
        path = Path(path)
        path = (path if path.is_absolute() else base / path).resolve()
        if not path.is_relative_to(base.resolve()):
            raise ValueError("Evidence must be inside the selected video folder")
        if not path.is_file():
            raise ValueError(f"Missing evidence: {path.name}")
        ext = path.suffix.lower()
        if ext not in MEDIA and ext not in TEXT:
            raise ValueError(f"Unsupported evidence type: {ext}")
        total += path.stat().st_size
        if total > MAX_BYTES:
            raise ValueError("Evidence exceeds 12 MiB; use short clips or sampled stills")
        name = path.relative_to(base).as_posix()
        names.append(name)
        if ext in TEXT:
            kinds.add("text")
            blocks.append({"type": "text", "text": f"\nEvidence {name}:\n" + path.read_text(encoding="utf-8") + "\n"})
        else:
            kind, mime = MEDIA[ext]
            kinds.add(kind)
            blocks.append({"type": "text", "text": f"\nEvidence: {name}\n"})
            data = silent_video(path) if kind == "video" else path.read_bytes()
            total += len(data) - path.stat().st_size
            if total > MAX_BYTES:
                raise ValueError("Visual evidence exceeds 12 MiB")
            block = {"type": kind, "mime_type": mime, "data": base64.b64encode(data).decode("ascii")}
            blocks.append(block)
    return blocks, names, kinds
