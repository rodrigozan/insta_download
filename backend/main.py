import os
import asyncio
from pathlib import Path
from typing import Optional

from fastapi import FastAPI, Depends, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session

from database import engine, get_db, Base
from models import Download, DownloadStatus, MediaType
from schemas import DownloadCreate, DownloadResponse, DownloadListResponse
from downloader import download_instagram_media, DOWNLOADS_DIR

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Instagram Downloader API",
    description="API para baixar posts, carrosséis e reels do Instagram",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/downloads", StaticFiles(directory=str(DOWNLOADS_DIR)), name="downloads")


async def process_download(download_id: int, url: str, db_session_factory):
    db = db_session_factory()
    try:
        download = db.query(Download).filter(Download.id == download_id).first()
        if not download:
            return

        download.status = DownloadStatus.downloading
        db.commit()

        result = await download_instagram_media(url)

        download.shortcode = result["shortcode"]
        download.username = result["username"]
        download.media_type = MediaType(result["media_type"])
        download.title = result["title"]
        download.filename = result["filename"]
        download.file_path = result["file_path"]
        download.thumbnail_path = result["thumbnail_path"]
        download.status = DownloadStatus.completed
        db.commit()

    except Exception as e:
        download = db.query(Download).filter(Download.id == download_id).first()
        if download:
            download.status = DownloadStatus.failed
            download.error_message = str(e)
            db.commit()
    finally:
        db.close()


@app.get("/")
def root():
    return {"message": "Instagram Downloader API", "version": "1.0.0"}


@app.get("/api/health")
def health_check():
    return {"status": "ok"}


@app.post("/api/downloads", response_model=DownloadResponse, status_code=202)
async def create_download(
    payload: DownloadCreate,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
):
    from database import SessionLocal

    download = Download(url=payload.url, status=DownloadStatus.pending)
    db.add(download)
    db.commit()
    db.refresh(download)

    background_tasks.add_task(
        process_download,
        download.id,
        payload.url,
        SessionLocal,
    )

    return download


@app.get("/api/downloads", response_model=DownloadListResponse)
def list_downloads(
    skip: int = 0,
    limit: int = 20,
    status: Optional[str] = None,
    db: Session = Depends(get_db),
):
    query = db.query(Download)
    if status:
        try:
            query = query.filter(Download.status == DownloadStatus(status))
        except ValueError:
            raise HTTPException(status_code=400, detail=f"Status inválido: {status}")

    total = query.count()
    items = query.order_by(Download.created_at.desc()).offset(skip).limit(limit).all()
    return DownloadListResponse(total=total, items=items)


@app.get("/api/downloads/{download_id}", response_model=DownloadResponse)
def get_download(download_id: int, db: Session = Depends(get_db)):
    download = db.query(Download).filter(Download.id == download_id).first()
    if not download:
        raise HTTPException(status_code=404, detail="Download não encontrado")
    return download


@app.delete("/api/downloads/{download_id}", status_code=204)
def delete_download(download_id: int, db: Session = Depends(get_db)):
    download = db.query(Download).filter(Download.id == download_id).first()
    if not download:
        raise HTTPException(status_code=404, detail="Download não encontrado")

    if download.file_path and Path(download.file_path).exists():
        try:
            import shutil
            parent = Path(download.file_path).parent
            shutil.rmtree(parent, ignore_errors=True)
        except Exception:
            pass

    db.delete(download)
    db.commit()


@app.get("/api/downloads/{download_id}/file")
def serve_download_file(download_id: int, db: Session = Depends(get_db)):
    download = db.query(Download).filter(Download.id == download_id).first()
    if not download:
        raise HTTPException(status_code=404, detail="Download não encontrado")
    if not download.file_path or not Path(download.file_path).exists():
        raise HTTPException(status_code=404, detail="Arquivo não encontrado")

    return FileResponse(
        path=download.file_path,
        filename=download.filename,
        media_type="application/octet-stream",
    )
