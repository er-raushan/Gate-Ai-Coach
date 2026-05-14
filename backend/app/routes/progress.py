from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.core.database import (
    get_db
)

from app.core.dependencies import (
    get_current_user
)

from app.models.progress import (
    Progress
)

router = APIRouter(
    prefix="/progress",
    tags=["Progress"]
)

@router.get("/")

def get_progress(

    db: Session = Depends(get_db),

    current_user = Depends(
        get_current_user
    )

):

    progress = db.query(
        Progress
    ).filter(

        Progress.user_id ==
        current_user.id

    ).all()

    if not progress:

        demo_subjects = [

            {
                "subject":"DBMS",
                "completion":72,
                "accuracy":82,
                "weak_topics":
                    "Normalization"
            },

            {
                "subject":"Operating Systems",
                "completion":64,
                "accuracy":76,
                "weak_topics":
                    "Deadlocks"
            },

            {
                "subject":"Computer Networks",
                "completion":58,
                "accuracy":69,
                "weak_topics":
                    "Subnetting"
            }

        ]

        for item in demo_subjects:

            new_progress = Progress(

                user_id=current_user.id,

                subject=item["subject"],

                completion=item["completion"],

                accuracy=item["accuracy"],

                weak_topics=item["weak_topics"]

            )

            db.add(new_progress)

        db.commit()

        progress = db.query(
            Progress
        ).filter(

            Progress.user_id ==
            current_user.id

        ).all()

    return progress