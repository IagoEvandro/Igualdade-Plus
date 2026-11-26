import os
from datetime import datetime, timedelta, timezone

from jose import jwt
from pwdlib import PasswordHash
from fastapi import HTTPException

from backend.models.user_model import (
    create_user,
    get_user_by_email
)

password_hash = PasswordHash.recommended()

SECRET_KEY = os.getenv("JWT_SECRET")
ALGORITHM = os.getenv("JWT_ALGORITHM", "HS256")
EXPIRE_MINUTES = int(os.getenv("JWT_EXPIRE_MINUTES", "60"))


def register(data):
    if not SECRET_KEY:
        raise RuntimeError("JWT_SECRET não configurado.")

    existing_user = get_user_by_email(data.email)

    if existing_user:
        raise HTTPException(
            status_code=409,
            detail="Email já cadastrado."
        )

    hashed_password = password_hash.hash(data.password)

    user_id = create_user(
        data.name,
        data.email,
        hashed_password
    )

    return {
        "id": user_id,
        "name": data.name,
        "email": data.email
    }


def login(data):
    if not SECRET_KEY:
        raise RuntimeError("JWT_SECRET não configurado.")

    user = get_user_by_email(data.email)

    if not user or not password_hash.verify(
        data.password,
        user["password_hash"]
    ):
        raise HTTPException(
            status_code=401,
            detail="Email ou senha incorretos."
        )

    expiration = datetime.now(timezone.utc) + timedelta(
        minutes=EXPIRE_MINUTES
    )

    token = jwt.encode(
        {
            "sub": str(user["id"]),
            "exp": expiration
        },
        SECRET_KEY,
        algorithm=ALGORITHM
    )

    return {
        "access_token": token,
        "token_type": "bearer"
    }