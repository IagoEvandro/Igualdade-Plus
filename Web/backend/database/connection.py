"""Conexão inicial com MySQL, configurada por variáveis de ambiente."""
import os
import mysql.connector
from mysql.connector import Error

def get_connection():
    return mysql.connector.connect(
        host=os.getenv("MYSQL_HOST", "localhost"),
        port=int(os.getenv("MYSQL_PORT", "3306")),
        user=os.getenv("MYSQL_USER", "root"),
        password=os.getenv("MYSQL_PASSWORD", ""),
        database=os.getenv("MYSQL_DATABASE", "igualdade_plus"),
    )

# Exemplo de uso: abrir conexão, executar SQL, fechar cursor e conexão.
