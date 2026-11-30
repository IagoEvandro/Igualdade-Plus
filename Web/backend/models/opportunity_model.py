
from backend.database.connection import get_connection


def get_all_opportunities():
    connection = get_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        cursor.execute("""
            SELECT id, name, category, description, created_at
            FROM opportunities
            ORDER BY id DESC
        """)

        return cursor.fetchall()

    finally:
        cursor.close()
        connection.close()


def create_opportunity(name, category, description):
    connection = get_connection()
    cursor = connection.cursor()

    try:
        cursor.execute("""
            INSERT INTO opportunities (name, category, description)
            VALUES (%s, %s, %s)
        """, (name, category, description))

        connection.commit()

        return {
            "id": cursor.lastrowid,
            "name": name,
            "category": category,
            "description": description
        }

    except Exception:
        connection.rollback()
        raise

    finally:
        cursor.close()
        connection.close()


def delete_opportunity(opportunity_id):
    connection = get_connection()
    cursor = connection.cursor()

    try:
        cursor.execute(
            "DELETE FROM opportunities WHERE id = %s",
            (opportunity_id,)
        )

        connection.commit()

        return cursor.rowcount > 0

    except Exception:
        connection.rollback()
        raise

    finally:
        cursor.close()
        connection.close()
