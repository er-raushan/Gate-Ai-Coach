from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import ForeignKey

from app.core.database import Base

class Progress(Base):

    __tablename__ = "progress"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    user_id = Column(
        Integer,
        ForeignKey("users.id")
    )

    subject = Column(
        String,
        nullable=False
    )

    completion = Column(
        Integer,
        default=0
    )

    accuracy = Column(
        Integer,
        default=0
    )

    weak_topics = Column(
        String,
        default=""
    )