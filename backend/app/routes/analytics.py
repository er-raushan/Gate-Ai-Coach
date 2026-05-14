from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.core.database import (
    get_db
)

from app.core.dependencies import (
    get_current_user
)

from app.models.analytics import (
    Analytics
)

router = APIRouter(
    prefix="/analytics",
    tags=["Analytics"]
)

@router.get("/")

def get_analytics(

    db: Session = Depends(get_db),

    current_user = Depends(
        get_current_user
    )

):

    analytics = db.query(
        Analytics
    ).filter(

        Analytics.user_id ==
        current_user.id

    ).first()

    if not analytics:

        analytics = Analytics(

            user_id=current_user.id,

            study_hours=128,

            accuracy=82,

            rank_prediction=248,

            questions_solved=1240

        )

        db.add(analytics)

        db.commit()

        db.refresh(analytics)

    return {

        "study_hours":
            analytics.study_hours,

        "accuracy":
            analytics.accuracy,

        "rank_prediction":
            analytics.rank_prediction,

        "questions_solved":
            analytics.questions_solved

    }