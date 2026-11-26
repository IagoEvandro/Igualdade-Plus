import os

from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError, jwt

from backend.models.auth_schema import (
    RegisterRequest,
    LoginRequest
)

from backend.models.user_model import get_user_by_id

from backend.controllers.auth_controller import (
    register,
    login
)

router = APIRouter(
    prefix="/api/auth",
    tags=["Autenticação"]
)

oauth2_scheme = OAuth2PasswordBearer(
    tokenUrl="/api/auth/login"
)


@router.post("/register")
def register_route(data: RegisterRequest):
    return register(data)


@router.post("/login")
def login_route(data: LoginRequest):
    return login(data)


def get_current_user(token: str = Depends(oauth2_scheme)):
    secret = os.getenv("JWT_SECRET")
    algorithm = os.getenv("JWT_ALGORITHM", "HS256")

    try:
        payload = jwt.decode(
            token,
            secret,
            algorithms=[algorithm]
        )

        user_id = payload.get("sub")

        if not user_id:
            raise HTTPException(
                status_code=401,
                detail="Token inválido."
            )

    except JWTError:
        raise HTTPException(
            status_code=401,
            detail="Token inválido ou expirado."
        )

    user = get_user_by_id(user_id)

    if not user:
        raise HTTPException(
            status_code=401,
            detail="Usuário não encontrado."
        )

    return user


@router.get("/me")
def get_profile(user=Depends(get_current_user)):
    return user