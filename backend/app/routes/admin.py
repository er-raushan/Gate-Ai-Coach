from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.core.database import get_db

from app.models.user import User

router = APIRouter(
    prefix="/admin",
    tags=["Admin"]
)

@router.get("/users")

def get_all_users(
    db: Session = Depends(get_db)
):

    users = db.query(User).all()

    return users