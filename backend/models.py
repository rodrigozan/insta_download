from sqlalchemy import Column, Integer, String, DateTime, Enum as SAEnum
from sqlalchemy.sql import func
from database import Base
import enum


class MediaType(str, enum.Enum):
    post = "post"
    carousel = "carousel"
    reel = "reel"
    unknown = "unknown"


class DownloadStatus(str, enum.Enum):
    pending = "pending"
    downloading = "downloading"
    completed = "completed"
    failed = "failed"


class Download(Base):
    __tablename__ = "downloads"

    id = Column(Integer, primary_key=True, index=True)
    url = Column(String, nullable=False)
    shortcode = Column(String, index=True)
    username = Column(String, nullable=True)
    media_type = Column(SAEnum(MediaType), default=MediaType.unknown)
    status = Column(SAEnum(DownloadStatus), default=DownloadStatus.pending)
    title = Column(String, nullable=True)
    filename = Column(String, nullable=True)
    file_path = Column(String, nullable=True)
    thumbnail_path = Column(String, nullable=True)
    error_message = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
