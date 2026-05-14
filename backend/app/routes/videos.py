import re

from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.schemas.video import PlaylistSchema

from app.core.database import (
    get_db
)

from app.core.dependencies import (
    get_current_user
)

from app.models.video import (
    Video
)

router = APIRouter(
    prefix="/videos",
    tags=["Videos"]
)

@router.get("/")

def get_videos(

    db: Session = Depends(get_db),

    current_user = Depends(
        get_current_user
    )

):

    videos = db.query(
        Video
    ).filter(

        Video.user_id ==
        current_user.id

    ).all()

    return videos


@router.post("/add-demo")

def add_demo_videos(

    db: Session = Depends(get_db),

    current_user = Depends(
        get_current_user
    )

):

    demo_videos = [

        {
            "title":
                "Complete DBMS in One Shot",

            "channel":
                "Gate Wallah",

            "duration":
                "8h 24m",

            "thumbnail":
"https://images.unsplash.com/photo-1515879218367-8466d910aaa4",

            "video_url":
"https://youtube.com/watch?v=dQw4w9WgXcQ"
        },

        {
            "title":
                "Operating Systems Marathon",

            "channel":
                "Unacademy",

            "duration":
                "5h 10m",

            "thumbnail":
"https://images.unsplash.com/photo-1498050108023-c5249f4df085",

            "video_url":
"https://youtube.com/watch?v=ysz5S6PUM-U"
        }

    ]

    for item in demo_videos:

        exists = db.query(
            Video
        ).filter(

            Video.title ==
            item["title"],

            Video.user_id ==
            current_user.id

        ).first()

        if not exists:

            video = Video(

                user_id=current_user.id,

                title=item["title"],

                channel=item["channel"],

                duration=item["duration"],

                thumbnail=item["thumbnail"],

                video_url=item["video_url"]

            )

            db.add(video)

    db.commit()

    return {

        "message":
            "Demo videos added"

    }


@router.post("/add-playlist")

def add_playlist(

    payload: PlaylistSchema,

    db: Session = Depends(get_db),

    current_user = Depends(
        get_current_user
    )

):

    playlist_link = payload.link

    playlist_id = None

    match = re.search(

        r'list=([a-zA-Z0-9_-]+)',

        playlist_link

    )

    if match:

        playlist_id = match.group(1)

    else:

        return {

            "error":
                "Invalid playlist URL"

        }

    existing = db.query(
        Video
    ).filter(

        Video.video_url ==
        playlist_link,

        Video.user_id ==
        current_user.id

    ).first()

    if existing:

        return {

            "message":
                "Playlist already added"

        }

    video = Video(

        user_id=current_user.id,

        title=
f"Playlist {playlist_id[:8]}",

        channel=
"Youtube Playlist",

        duration=
"Playlist",

        thumbnail=
f"https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg",

        video_url=
playlist_link

    )

    db.add(video)

    db.commit()

    db.refresh(video)

    return {

        "message":
            "Playlist Added"

    }


@router.get("/clear")

def clear_videos(

    db: Session = Depends(get_db)

):

    db.query(Video).delete()

    db.commit()

    return {

        "message":
            "Videos cleared"

    }