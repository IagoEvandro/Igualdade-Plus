from backend.database.connection import get_connection

def get_all_opportunities():
    connection = get_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        cursor.execute("SELECT * FROM opportunities ORDER BY id DESC")
        return cursor.fetchall()

    finally:
        cursor.close()
        connection.close()


def create_opportunity(title, description, category, location):
    connection = get_connection()
    cursor = connection.cursor()

    try:
        cursor.execute(
            """
            INSERT INTO opportunities (title, description, category, location)
            VALUES (%s, %s, %s, %s)
            """,
            (title, description, category, location)
        )

        connection.commit()
        return cursor.lastrowid

    finally:
        cursor.close()
        connection.close()