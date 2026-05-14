from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.core.database import (
    get_db
)

from app.models.user import User

from app.schemas.auth import (
    RegisterSchema,
    LoginSchema
)

from app.core.security import (
    hash_password,
    verify_password,
    create_access_token
)

router = APIRouter(
    prefix="/auth",
    tags=["Auth"]
)

# REGISTER

@router.post("/register")

def register(

    user: RegisterSchema,

    db: Session = Depends(get_db)

):

    existing_user = db.query(User).filter(
        User.email == user.email
    ).first()

    if existing_user:

        raise HTTPException(

            status_code=400,

            detail="Email already exists"

        )

    new_user = User(

        name=user.name,

        email=user.email,

        hashed_password=hash_password(
            user.password
        )

    )

    db.add(new_user)

    db.commit()

    db.refresh(new_user)

    return {

        "message":
        "User created successfully"

    }

# LOGIN

@router.post("/login")

def login(

    user: LoginSchema,

    db: Session = Depends(get_db)

):

    existing_user = db.query(User).filter(
        User.email == user.email
    ).first()

    if not existing_user:

        raise HTTPException(

            status_code=401,

            detail="Invalid credentials"

        )

    valid_password = verify_password(

        user.password,

        existing_user.hashed_password

    )

    if not valid_password:

        raise HTTPException(

            status_code=401,

            detail="Invalid credentials"

        )

    access_token = create_access_token(

        data={

            "sub":
            existing_user.email

        }

    )

    return {

        "access_token":
        access_token,

        "token_type":
        "bearer"

    }