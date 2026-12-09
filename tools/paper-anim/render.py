#!/usr/bin/env python3
"""Render deterministic paper-animation pages with Playwright and ffmpeg."""

from __future__ import annotations

import argparse
import subprocess
from pathlib import Path

import imageio_ffmpeg
from playwright.sync_api import sync_playwright


FPS = 30
WIDTH = 1920
HEIGHT = 1080


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("page", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("duration", type=float)
    parser.add_argument(
        "--frames",
        help="Comma-separated timestamps in seconds for still-image QA renders.",
    )
    parser.add_argument("--crf", type=int, default=18)
    return parser.parse_args()


def frame_times(value: str | None) -> list[float]:
    if not value:
        return []
    return [float(item.strip()) for item in value.split(",") if item.strip()]


def render_page(page_path: Path, output_path: Path, duration: float, still_times: list[float], crf: int) -> None:
    output_path.parent.mkdir(parents=True, exist_ok=True)
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()

    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True)
        page = browser.new_page(viewport={"width": WIDTH, "height": HEIGHT}, device_scale_factor=1)
        page.goto(page_path.resolve().as_uri(), wait_until="load")
        page.evaluate("document.fonts && document.fonts.ready")

        if not page.evaluate("typeof window.render === 'function'"):
            raise RuntimeError(f"{page_path} must define window.render(t)")

        if still_times:
            still_dir = output_path.with_suffix(".stills")
            still_dir.mkdir(parents=True, exist_ok=True)
            for index, timestamp in enumerate(still_times):
                page.evaluate("(timestamp) => window.render(timestamp)", timestamp)
                page.screenshot(
                    path=str(still_dir / f"frame-{index:02d}-{timestamp:.2f}s.jpg"),
                    type="jpeg",
                    quality=92,
                )

        if duration <= 0:
            browser.close()
            return

        command = [
            ffmpeg,
            "-y",
            "-f",
            "image2pipe",
            "-vcodec",
            "mjpeg",
            "-r",
            str(FPS),
            "-i",
            "-",
            "-an",
            "-c:v",
            "libx264",
            "-crf",
            str(crf),
            "-pix_fmt",
            "yuv420p",
            "-movflags",
            "+faststart",
            str(output_path),
        ]
        process = subprocess.Popen(command, stdin=subprocess.PIPE)
        assert process.stdin is not None
        try:
            for frame_number in range(round(duration * FPS)):
                timestamp = frame_number / FPS
                page.evaluate("(time) => window.render(time)", timestamp)
                process.stdin.write(page.screenshot(type="jpeg", quality=90))
        finally:
            process.stdin.close()

        return_code = process.wait()
        if return_code:
            raise RuntimeError(f"ffmpeg exited with status {return_code}")
        browser.close()


def main() -> None:
    args = parse_args()
    render_page(args.page, args.output, args.duration, frame_times(args.frames), args.crf)


if __name__ == "__main__":
    main()
