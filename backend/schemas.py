from pydantic import BaseModel, HttpUrl
from typing import Optional
from datetime import datetime
from models import MediaType, DownloadStatus


class DownloadCreate(BaseModel):
    url: str


class DownloadResponse(BaseModel):
    id: int
    url: str
    shortcode: Optional[str] = None
    username: Optional[str] = None
    media_type: MediaType
    status: DownloadStatus
    title: Optional[str] = None
    filename: Optional[str] = None
    file_path: Optional[str] = None
    thumbnail_path: Optional[str] = None
    error_message: Optional[str] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    model_config = {"from_attributes": True}


class DownloadListResponse(BaseModel):
    total: int
    items: list[DownloadResponse]
