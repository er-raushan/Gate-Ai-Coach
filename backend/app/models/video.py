from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import ForeignKey

from app.core.database import Base

class Video(Base):

    __tablename__ = "videos"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    user_id = Column(
        Integer,
        ForeignKey("users.id")
    )

    title = Column(
        String,
        nullable=False
    )

    channel = Column(
        String,
        nullable=False
    )

    duration = Column(
        String,
        nullable=False
    )

    thumbnail = Column(
        String,
        nullable=False
    )

    video_url = Column(
        String,
        nullable=False
    )