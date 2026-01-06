    
from pathlib import Path
# from app.prompt.prompt import PROMPT
# from app.models import WalkthroughStep
import google.generativeai as genai
from fastapi import HTTPException, WebSocketException
import ffmpeg
import json
import os
import uuid
import os
import time
import json
import uuid
import ffmpeg
import cv2
from pathlib import Path
from fastapi import HTTPException
import google.generativeai as genai
# from app.config import get_settings
# settings = get_settings()


genai.configure(api_key="AIzaSyD86pwsW1RfmjKvMKNNnyYKcONQXVw10I8") 

MODEL = "gemini-2.5-flash" 
TEMP_DIR = Path("data")
TEMP_DIR.mkdir(exist_ok=True)
import time

PROMPT = """
You are an expert technical writer and UI/UX analyst.

Watch the entire video (screen recording + voice narration) and extract the exact workflow being demonstrated.

Your job: Break it into 6–12 meaningful steps (never more than 12).

Return ONLY valid JSON in this exact format — no extra text, no markdown, no explanations:

{
  "title": "Short, clear title of the process (e.g., 'How to Create a New Project in Notion')",
  "doc_type": "type of documents: Technical, How-To, Tutorial, etc.",
  "steps": [
    {
      "step": 1,
      "timestamp": 12.4,
      "action": "Click the 'New Project' button in the top-right corner",
      "details": "The blue floating button labeled with a + icon. Narrator says: 'First, click New Project'.",
      "tip": "You need to be logged in to see this button"
    }
  ],
  "summary": "3–5 bullet point TL;DR of the entire process"
}

RULES:
- Choose the EXACT second where the key action is visible
- Timestamps must be float (e.g., 12.4, 45.0)
- Never guess — only include steps you clearly see and hear
- Prefer moments with visual change
- Include spoken instructions in "details" when helpful
- Leave "tip" empty if no tip
- Maximum 12 steps
"""


# ======================================================
# 1. VIDEO OPTIMIZATION → Downscale + Remove Static Parts
# ======================================================

import ffmpeg
from pathlib import Path


from pathlib import Path
import ffmpeg

def downscale_video(input_path: Path,out_path: Path, width: int = 640) -> Path:
    """
    Downscale video to given width (must be int).
    Height is automatically calculated and forced to even number.
    """
    input_path = Path(input_path).resolve()
    if not input_path.is_file():
        raise FileNotFoundError(f"Input file not found: {input_path}")

    # ← THIS IS THE FIX: force width to be int + even
    if not isinstance(width, int):
        raise TypeError(f"width must be an integer, got {type(width).__name__}")
    if width <= 0:
        raise ValueError("width must be > 0")
    if width % 2 != 0:
        width += 1  # make it even (H.264 requirement)

    output_path = input_path.with_name(f"{input_path.stem}_lowres.mp4")

    try:
        stream = (
            ffmpeg
            .input(str(input_path))
            .filter('scale', width, -2)        # -2 = keep aspect ratio, height divisible by 2
            .output(
                str(output_path),
                vcodec='libx264',
                acodec='aac',
                crf=23,
                preset='medium',
                movflags='+faststart',
                format='mp4'
            )
            .overwrite_output()
        )

        ffmpeg.run(stream, quiet=True, capture_stderr=True, overwrite_output=True)

        # Safety check
        if output_path.stat().st_size < 50 * 1024:  # < 50 KB → almost certainly failed
            output_path.unlink(missing_ok=True)
            raise RuntimeError("Encoded file is too small – encoding probably failed")

        return output_path

    except ffmpeg.Error as e:
        error = e.stderr.decode('utf8', errors='replace') if e.stderr else "Unknown FFmpeg error"
        raise RuntimeError(f"FFmpeg failed → {error}") from e
    


import cv2
import numpy as np
from pathlib import Path

def detect_static_frames(video_path: Path,
                         diff_threshold: float = 0.008,   # 0.8 % of pixels changed → static
                         min_duration: float = 2.5,       # seconds
                         blur_size: int = 21) -> list[tuple[float, float]]:
    """
    Robust static-scene detection that works on real videos.
    """
    cap = cv2.VideoCapture(str(video_path))
    if not cap.isOpened():
        raise ValueError(f"Cannot open video: {video_path}")

    fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
    total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    prev_gray = None
    static_ranges = []
    start_time = None
    frame_idx = 0

    while True:
        ret, frame = cap.read()
        if not ret:
            break

        frame_idx += 1
        current_time = frame_idx / fps

        # Heavy blur + downscale = ignore noise, timestamps, subtitles
        small = cv2.resize(frame, (320, 180))                     # 1/4–1/6 resolution is enough
        gray = cv2.cvtColor(small, cv2.COLOR_BGR2GRAY)
        gray = cv2.GaussianBlur(gray, (blur_size, blur_size), 0)

        if prev_gray is not None:
            diff = cv2.absdiff(gray, prev_gray)
            changed_ratio = cv2.countNonZero(diff) / diff.size

            is_static = changed_ratio < diff_threshold

            if is_static:
                if start_time is None:
                    start_time = current_time
            else:
                if start_time is not None and (current_time - start_time) >= min_duration:
                    static_ranges.append((round(start_time, 3), round(current_time, 3)))
                start_time = None

        prev_gray = gray

    # don't forget last segment
    if start_time is not None and (current_time - start_time) >= min_duration:
        static_ranges.append((round(start_time, 3), round(current_time, 3)))

    cap.release()
    return static_ranges


def remove_static_sections(input_video: Path, output_video: Path, static_ranges):
    """Remove static intervals using FFmpeg (correct boolean logic)."""
    input_video = Path(input_video)
    output_video = Path(output_video)

    if not static_ranges:
        print("No static parts → just copying + re-encoding")
        return downscale_video(input_video, output_video)  # or just copy if you want

    # Build: between(t,10,15)+between(t,30,45)+...
    between_filters = [f"between(t,{start:.3f},{end:.3f})" for start, end in static_ranges]
    or_expression = "+".join(between_filters)

    # CRITICAL: Triple parentheses to force correct parsing in FFmpeg
    select_expr = f"not(({or_expression}))"

    print(f"Removing static parts with filter: select='{select_expr}'")

    try:
        (
            ffmpeg
            .input(str(input_video))
            .filter('select', select_expr)
            .filter('setpts', 'N/FRAME_RATE/TB')   # fix timestamps after cutting
            .output(
                str(output_video),
                vcodec='libx264',
                acodec='aac',
                preset='fast',
                crf=23,
                movflags='+faststart'
            )
            .overwrite_output()
            .run(quiet=False, capture_stderr=True)
        )
    except ffmpeg.Error as e:
        err = e.stderr.decode() if e.stderr else ""
        print("FFmpeg error:", err)
        raise

    if output_video.stat().st_size < 100_000:
        print("Output too small → probably failed")
        output_video.unlink(missing_ok=True)
        raise RuntimeError("Static removal failed – output corrupted")

    return output_video


def optimize_video_for_gemini(video_path: Path) -> Path:
    """Downscale + trim static parts → cost ~80% lower."""
    lowres = video_path.parent / f"{video_path.stem}_lowres.mp4"
    optimized = video_path.parent / f"{video_path.stem}_optimized.mp4"

    print("→ Downscaling...")
    downscale_video(video_path, lowres)

    print("→ Detecting static intervals...")
    static_ranges = detect_static_frames(lowres)

    print(f"→ Static intervals: {static_ranges}")

    print("→ Removing static...")
    return remove_static_sections(lowres, optimized, static_ranges)


# ===========================
# Gemini File Activation
# ===========================
def wait_until_active(file_obj, timeout=60):
    start = time.time()
    while time.time() - start < timeout:
        f = genai.get_file(file_obj.name)
        print("File state:", f.state.name)

        if f.state.name == "ACTIVE":
            return f

        if f.state.name == "FAILED":
            raise RuntimeError("Gemini failed to process video")

        time.sleep(1)

    raise RuntimeError("Timed out waiting for Gemini file activation")


# ===========================
# Extract Frames
# ===========================
def extract_frames(video_path: Path, result: dict, video_id: str):
    paths = []
    for step in result["steps"]:
        ts = step["timestamp"]
        img = TEMP_DIR / f"{video_id}_{step['step']}.jpg"

        try:
            (
                ffmpeg
                .input(str(video_path), ss=ts)
                .output(str(img), vframes=1, **{"q:v": "2"})
                .overwrite_output()
                .run(quiet=True)
            )
            paths.append(str(img))
        except Exception as e:
            print("Frame error:", e)
            paths.append(None)

    return paths


# ===========================
# MAIN FUNCTION
# ===========================
def video_to_walkthrough(video_path: Path):
    if not video_path.exists():
        raise HTTPException(status_code=404, detail="Video not found")

    # STEP 1 — Optimize input
    print("\n=== Optimizing video for Gemini (cheap mode) ===")
    optimized_video = optimize_video_for_gemini(video_path)
    print("Optimized video at:", optimized_video)
    # STEP 2 — Upload
    print("\nUploading optimized video...")
    file_obj = genai.upload_file(path=str(optimized_video))

    file_obj = wait_until_active(file_obj)

    # STEP 3 — Ask Gemini
    print("Requesting walkthrough from Gemini...")
    model = genai.GenerativeModel(MODEL,generation_config={
        "response_mime_type": "application/json",   # THIS IS THE MAGIC
        "temperature": 0.4,
        "top_p": 0.8,
    })
    res = model.generate_content([file_obj, PROMPT])

    # STEP 4 — Safe JSON parse
    try:
        result = json.loads(res.text)
    except:
        print("\nGemini raw output:", res.text)
        raise HTTPException(status_code=500, detail="Invalid JSON from Gemini")

    # STEP 5 — Extract frames
    video_id = uuid.uuid4().hex
    frame_paths = extract_frames(optimized_video, result, video_id)

    for i, step in enumerate(result["steps"]):
        step["image"] = frame_paths[i]

    return result


# ===========================
# CLI Test Run
# ===========================
if __name__ == "__main__":
    video_path = Path("/Users/ashishkattel/Downloads/screen-capture.mp4")
    output = video_to_walkthrough(video_path)
    print(json.dumps(output, indent=2))
