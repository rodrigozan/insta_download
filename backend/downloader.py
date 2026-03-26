import os
import re
import asyncio
import yt_dlp
from pathlib import Path
from typing import Callable, Optional

DOWNLOADS_DIR = Path("downloads")
DOWNLOADS_DIR.mkdir(exist_ok=True)


def extract_shortcode(url: str) -> Optional[str]:
    patterns = [
        r"instagram\.com/p/([A-Za-z0-9_-]+)",
        r"instagram\.com/reel/([A-Za-z0-9_-]+)",
        r"instagram\.com/tv/([A-Za-z0-9_-]+)",
    ]
    for pattern in patterns:
        match = re.search(pattern, url)
        if match:
            return match.group(1)
    return None


def detect_media_type(info: dict) -> str:
    url = info.get("webpage_url", "")
    entries = info.get("entries")

    if entries and len(entries) > 1:
        return "carousel"

    if "reel" in url.lower() or "tv" in url.lower():
        return "reel"

    vcodec = info.get("vcodec", "none")
    if vcodec and vcodec != "none":
        return "reel"

    return "post"


def build_ydl_opts(output_dir: Path, shortcode: str) -> dict:
    return {
        "outtmpl": str(output_dir / f"{shortcode}_%(autonumber)s.%(ext)s"),
        "format": "bestvideo[ext=mp4]+bestaudio[ext=m4a]/best[ext=mp4]/best",
        "writeinfojson": False,
        "writethumbnail": True,
        "quiet": True,
        "no_warnings": True,
        "ignoreerrors": False,
        "noplaylist": False,
        "merge_output_format": "mp4",
    }


async def download_instagram_media(
    url: str,
    on_progress: Optional[Callable] = None,
) -> dict:
    shortcode = extract_shortcode(url)
    if not shortcode:
        raise ValueError("URL do Instagram inválida. Use URLs de posts, reels ou carrosséis.")

    output_dir = DOWNLOADS_DIR / shortcode
    output_dir.mkdir(parents=True, exist_ok=True)

    ydl_opts = build_ydl_opts(output_dir, shortcode)

    if on_progress:
        def progress_hook(d):
            if d["status"] == "downloading":
                downloaded = d.get("downloaded_bytes", 0)
                total = d.get("total_bytes") or d.get("total_bytes_estimate", 0)
                percent = (downloaded / total * 100) if total else 0
                asyncio.get_event_loop().call_soon_threadsafe(
                    lambda: asyncio.ensure_future(on_progress(percent))
                )
        ydl_opts["progress_hooks"] = [progress_hook]

    loop = asyncio.get_event_loop()

    def run_download():
        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            info = ydl.extract_info(url, download=True)
            return info

    info = await loop.run_in_executor(None, run_download)

    if not info:
        raise RuntimeError("Falha ao obter informações da mídia.")

    files = sorted(output_dir.iterdir())
    media_files = [f for f in files if f.suffix.lower() in (".mp4", ".jpg", ".jpeg", ".png", ".webp") and "thumbnail" not in f.name.lower()]
    thumbnail_files = [f for f in files if "thumbnail" in f.name.lower() or f.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp") and f not in media_files]

    main_file = media_files[0] if media_files else (files[0] if files else None)
    thumbnail = thumbnail_files[0] if thumbnail_files else None

    # Re-scan properly
    all_files = list(output_dir.iterdir())
    video_files = [f for f in all_files if f.suffix.lower() in (".mp4", ".mkv", ".webm")]
    image_files = [f for f in all_files if f.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp")]
    thumb_files = [f for f in image_files if "thumb" in f.name.lower() or ".jpg" in f.name.lower()]

    media_file = video_files[0] if video_files else (image_files[0] if image_files else None)
    thumbnail_file = thumb_files[0] if thumb_files else None

    media_type = detect_media_type(info)
    username = info.get("uploader_id") or info.get("uploader") or ""
    title = info.get("title") or info.get("description") or ""

    return {
        "shortcode": shortcode,
        "username": username,
        "media_type": media_type,
        "title": title[:255] if title else "",
        "filename": media_file.name if media_file else None,
        "file_path": str(media_file) if media_file else None,
        "thumbnail_path": str(thumbnail_file) if thumbnail_file else None,
    }
