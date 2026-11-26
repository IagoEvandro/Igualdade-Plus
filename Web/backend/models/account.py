from pydantic import BaseModel, EmailStr, Field

class AccountCreate(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)

class AccountUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=2, max_length=80)
    email: EmailStr | None = None
    password: str | None = Field(default=None, min_length=8, max_length=128)

class AccountPublic(BaseModel):
    id: int
    name: str
    email: EmailStr

# Armazenamento temporário do protótipo (em memória).
accounts: dict[int, dict] = {}
email_index: dict[str, int] = {}
next_account_id = 1
