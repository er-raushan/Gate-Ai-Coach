from passlib.context import CryptContext

from jose import jwt

from datetime import datetime
from datetime import timedelta

from dotenv import load_dotenv

import os

load_dotenv()

SECRET_KEY = os.getenv(
    "SECRET_KEY"
)

ALGORITHM = os.getenv(
    "ALGORITHM"
)

ACCESS_TOKEN_EXPIRE_MINUTES = 30

pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)

def hash_password(password):

    return pwd_context.hash(
        str(password)[:72]
    )

def verify_password(
    plain_password,
    hashed_password
):

    return pwd_context.verify(
        str(plain_password)[:72],
        hashed_password
    )

def create_access_token(data):

    to_encode = data.copy()

    expire = datetime.utcnow() + timedelta(
        minutes=ACCESS_TOKEN_EXPIRE_MINUTES
    )

    to_encode.update({
        "exp": expire
    })

    return jwt.encode(
        to_encode,
        SECRET_KEY,
        algorithm=ALGORITHM
    )