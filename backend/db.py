"""
MamanBol — деректер қабаты (db.py)
PostgreSQL (нақты) немесе SQLite (жергілікті тест/дамыту) қолдайды.
DB_ENGINE=postgres (әдепкі) немесе DB_ENGINE=sqlite арқылы ауыстырылады.
"""
import os
import json

ENGINE = os.environ.get("DB_ENGINE", "postgres").lower()
PH = "%s" if ENGINE == "postgres" else "?"

if ENGINE == "postgres":
    import psycopg2
    import psycopg2.extras

    def connect():
        return psycopg2.connect(
            host=os.environ.get("DB_HOST", "localhost"),
            port=os.environ.get("DB_PORT", "5432"),
            dbname=os.environ.get("DB_NAME", "mamanbol"),
            user=os.environ.get("DB_USER", "postgres"),
            password=os.environ.get("DB_PASSWORD", ""),
        )
else:
    import sqlite3

    def connect():
        con = sqlite3.connect(os.environ.get("SQLITE_PATH", "mamanbol.db"))
        con.row_factory = sqlite3.Row
        return con


def _dumps(v):
    return json.dumps(v)


def _loads(v):
    if isinstance(v, (dict, list)):
        return v
    return json.loads(v)


def init_db():
    """SQLite үшін кестелерді жасайды (Postgres-те schema.sql қолданыңыз)."""
    if ENGINE == "postgres":
        return
    con = connect()
    cur = con.cursor()
    cur.executescript(
        """
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL, email TEXT NOT NULL UNIQUE,
            pw_hash TEXT NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
        CREATE TABLE IF NOT EXISTS results (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL, code TEXT NOT NULL, scores TEXT NOT NULL,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP);
        CREATE TABLE IF NOT EXISTS favorites (
            user_id INTEGER NOT NULL, profession_id TEXT NOT NULL,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (user_id, profession_id));
        """
    )
    con.commit()
    con.close()


# ---------- Users ----------
def create_user(name, email, pw_hash):
    con = connect(); cur = con.cursor()
    try:
        if ENGINE == "postgres":
            cur.execute(f"INSERT INTO users(name,email,pw_hash) VALUES({PH},{PH},{PH}) RETURNING id", (name, email, pw_hash))
            uid = cur.fetchone()[0]
        else:
            cur.execute(f"INSERT INTO users(name,email,pw_hash) VALUES({PH},{PH},{PH})", (name, email, pw_hash))
            uid = cur.lastrowid
        con.commit()
        return uid
    finally:
        con.close()


def get_user_by_email(email):
    con = connect(); cur = con.cursor()
    try:
        cur.execute(f"SELECT id,name,email,pw_hash FROM users WHERE email={PH}", (email,))
        r = cur.fetchone()
        return None if r is None else {"id": r[0], "name": r[1], "email": r[2], "pw_hash": r[3]}
    finally:
        con.close()


def get_user_by_id(uid):
    con = connect(); cur = con.cursor()
    try:
        cur.execute(f"SELECT id,name,email FROM users WHERE id={PH}", (uid,))
        r = cur.fetchone()
        return None if r is None else {"id": r[0], "name": r[1], "email": r[2]}
    finally:
        con.close()


# ---------- Results ----------
def add_result(uid, code, scores):
    con = connect(); cur = con.cursor()
    try:
        cur.execute(f"INSERT INTO results(user_id,code,scores) VALUES({PH},{PH},{PH})", (uid, code, _dumps(scores)))
        con.commit()
    finally:
        con.close()


def list_results(uid, limit=50):
    con = connect(); cur = con.cursor()
    try:
        cur.execute(f"SELECT code,scores,created_at FROM results WHERE user_id={PH} ORDER BY id DESC LIMIT {PH}", (uid, limit))
        return [{"code": r[0], "scores": _loads(r[1]), "date": str(r[2])[:10]} for r in cur.fetchall()]
    finally:
        con.close()


# ---------- Favorites ----------
def list_favorites(uid):
    con = connect(); cur = con.cursor()
    try:
        cur.execute(f"SELECT profession_id FROM favorites WHERE user_id={PH} ORDER BY created_at", (uid,))
        return [r[0] for r in cur.fetchall()]
    finally:
        con.close()


def toggle_favorite(uid, pid):
    con = connect(); cur = con.cursor()
    try:
        cur.execute(f"SELECT 1 FROM favorites WHERE user_id={PH} AND profession_id={PH}", (uid, pid))
        if cur.fetchone():
            cur.execute(f"DELETE FROM favorites WHERE user_id={PH} AND profession_id={PH}", (uid, pid))
        else:
            cur.execute(f"INSERT INTO favorites(user_id,profession_id) VALUES({PH},{PH})", (uid, pid))
        con.commit()
        return list_favorites(uid)
    finally:
        con.close()
