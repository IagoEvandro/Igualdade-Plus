from fastapi import HTTPException
from pwdlib import PasswordHash
from backend.database.connection import get_connection
from backend.models.account import AccountCreate, AccountUpdate

hasher = PasswordHash.recommended()


def create(payload: AccountCreate):
    connection = get_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        email = str(payload.email).lower()

        cursor.execute("SELECT id FROM users WHERE email = %s", (email,))
        if cursor.fetchone():
            raise HTTPException(status_code=409, detail="Email já cadastrado")

        password_hash = hasher.hash(payload.password)

        cursor.execute(
            """
            INSERT INTO users (name, email, password_hash)
            VALUES (%s, %s, %s)
            """,
            (payload.name.strip(), email, password_hash)
        )

        connection.commit()

        return {
            "id": cursor.lastrowid,
            "name": payload.name.strip(),
            "email": email
        }

    finally:
        cursor.close()
        connection.close()


def list_all():
    connection = get_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        cursor.execute("SELECT id, name, email FROM users")
        return cursor.fetchall()
    finally:
        cursor.close()
        connection.close()


def get(account_id: int):
    connection = get_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        cursor.execute(
            "SELECT id, name, email FROM users WHERE id = %s",
            (account_id,)
        )
        item = cursor.fetchone()

        if not item:
            raise HTTPException(status_code=404, detail="Conta não encontrada")

        return item
    finally:
        cursor.close()
        connection.close()


def update(account_id: int, payload: AccountUpdate):
    data = payload.model_dump(exclude_unset=True)

    connection = get_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        cursor.execute(
            "SELECT id, name, email, password_hash FROM users WHERE id = %s",
            (account_id,)
        )
        item = cursor.fetchone()

        if not item:
            raise HTTPException(status_code=404, detail="Conta não encontrada")

        if data.get("email") is not None:
            email = str(data["email"]).lower()

            cursor.execute(
                "SELECT id FROM users WHERE email = %s AND id != %s",
                (email, account_id)
            )

            if cursor.fetchone():
                raise HTTPException(status_code=409, detail="Email já cadastrado")

            item["email"] = email

        if data.get("name") is not None:
            item["name"] = data["name"].strip()

        if data.get("password") is not None:
            item["password_hash"] = hasher.hash(data["password"])

        cursor.execute(
            """
            UPDATE users
            SET name = %s, email = %s, password_hash = %s
            WHERE id = %s
            """,
            (
                item["name"],
                item["email"],
                item["password_hash"],
                account_id
            )
        )

        connection.commit()

        return {
            "id": item["id"],
            "name": item["name"],
            "email": item["email"]
        }

    finally:
        cursor.close()
        connection.close()


def delete(account_id: int):
    connection = get_connection()
    cursor = connection.cursor()

    try:
        cursor.execute("DELETE FROM users WHERE id = %s", (account_id,))

        if cursor.rowcount == 0:
            raise HTTPException(status_code=404, detail="Conta não encontrada")

        connection.commit()

    finally:
        cursor.close()
        connection.close()