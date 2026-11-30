import secrets
import sqlite3
from datetime import datetime, timedelta, timezone

import bcrypt

from server.db.database import get_db

SESSION_DAYS = 7


def _public_user(user):
    return {
        "id": user["id"],
        "username": user["username"],
        "email": user["email"],
    }


def signup(username, email, password, ninja_name):
    if not username or not email or not password or not ninja_name:
        raise ValueError("Username, email, password, and ninja name are required")

    username = username.strip()
    email = email.strip()
    ninja_name = ninja_name.strip()

    if not username or not email or not password or not ninja_name:
        raise ValueError("Username, email, password, and ninja name are required")

    password_hash = bcrypt.hashpw(
        password.encode("utf-8"),
        bcrypt.gensalt(),
    ).decode("utf-8")

    connection = get_db()
    try:
        cursor = connection.execute(
            "INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)",
            (username, email, password_hash),
        )
        user_id = cursor.lastrowid

        cursor = connection.execute(
            "INSERT INTO ninjas (user_id, name) VALUES (?, ?)",
            (user_id, ninja_name),
        )
        ninja_id = cursor.lastrowid

        connection.commit()
    except sqlite3.IntegrityError:
        connection.rollback()
        raise ValueError("Username or email already exists")
    finally:
        connection.close()

    return {
        "user": {"id": user_id, "username": username, "email": email},
        "ninja": {"id": ninja_id, "user_id": user_id, "name": ninja_name},
    }


def signin(username_or_email, password):
    if not username_or_email or not password:
        raise ValueError("Username and password are required")

    username_or_email = username_or_email.strip()

    connection = get_db()
    try:
        user = connection.execute(
            "SELECT * FROM users WHERE username = ? OR email = ?",
            (username_or_email, username_or_email),
        ).fetchone()

        if user is None or not bcrypt.checkpw(
            password.encode("utf-8"),
            user["password_hash"].encode("utf-8"),
        ):
            raise ValueError("Invalid credentials")

        token = secrets.token_urlsafe(32)
        expires_at = (
            datetime.now(timezone.utc) + timedelta(days=SESSION_DAYS)
        ).isoformat()

        connection.execute(
            "INSERT INTO sessions (user_id, token, expires_at) VALUES (?, ?, ?)",
            (user["id"], token, expires_at),
        )
        connection.commit()
    finally:
        connection.close()

    return {
        "user": _public_user(user),
        "token": token,
        "expires_at": expires_at,
    }
