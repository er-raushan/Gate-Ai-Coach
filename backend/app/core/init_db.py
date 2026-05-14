from app.core.database import (
    Base,
    engine,
    SessionLocal
)
from app.models.video import Video

from app.models.user import User

from app.models.analytics import Analytics

from app.models.progress import Progress

from app.core.security import (
    hash_password
)

def create_tables():

    Base.metadata.create_all(
        bind=engine
    )

    db = SessionLocal()

    existing_user = db.query(User).filter(
        User.email == "admin@gmail.com"
    ).first()

    if not existing_user:

        demo_user = User(

            name="Raushan",

            email="admin@gmail.com",

            hashed_password=hash_password(
                "12345678"
            )

        )

        db.add(demo_user)

        db.commit()

    db.close()