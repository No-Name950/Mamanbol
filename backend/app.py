"""
MamanBol — бэкенд API (Flask + PostgreSQL)
Эндпоинттер:
  POST /api/register  {name,email,password}  -> {token, user}
  POST /api/login     {email,password}        -> {token, user}
  GET  /api/me        (Bearer token)          -> {user}
  GET  /api/results                            -> [{code,scores,date}]
  POST /api/results   {code,scores}            -> {ok}
  GET  /api/favorites                          -> {favorites:[id]}
  POST /api/favorites {profession_id}          -> {favorites:[id]}
  GET  /api/health                             -> {ok}

Құпиясөз werkzeug (pbkdf2) арқылы хештеледі, токен itsdangerous арқылы қол қойылады.
"""
import os
import re
from flask import Flask, request, jsonify, g
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
from itsdangerous import URLSafeTimedSerializer, BadSignature, SignatureExpired

try:
    from dotenv import load_dotenv
    load_dotenv()
except Exception:
    pass

import db

app = Flask(__name__)
SECRET = os.environ.get("SECRET_KEY", "dev-secret-change-me")
CORS(app, resources={r"/api/*": {"origins": os.environ.get("CORS_ORIGINS", "*").split(",")}})
signer = URLSafeTimedSerializer(SECRET, salt="mamanbol-auth")
TOKEN_MAX_AGE = 60 * 60 * 24 * 30  # 30 күн
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")

db.init_db()


def make_token(uid):
    return signer.dumps({"uid": uid})


def current_user():
    auth = request.headers.get("Authorization", "")
    if not auth.startswith("Bearer "):
        return None
    try:
        data = signer.loads(auth[7:], max_age=TOKEN_MAX_AGE)
    except (BadSignature, SignatureExpired):
        return None
    return db.get_user_by_id(data.get("uid"))


def require_auth():
    u = current_user()
    if not u:
        return None, (jsonify({"error": "unauthorized"}), 401)
    return u, None


@app.get("/api/health")
def health():
    return jsonify({"ok": True})


@app.post("/api/register")
def register():
    d = request.get_json(silent=True) or {}
    name = (d.get("name") or "").strip()
    email = (d.get("email") or "").strip().lower()
    pw = d.get("password") or ""
    if len(name) < 2:
        return jsonify({"error": "name"}), 400
    if not EMAIL_RE.match(email):
        return jsonify({"error": "email"}), 400
    if len(pw) < 6:
        return jsonify({"error": "password"}), 400
    if db.get_user_by_email(email):
        return jsonify({"error": "exists"}), 409
    uid = db.create_user(name, email, generate_password_hash(pw))
    return jsonify({"token": make_token(uid), "user": {"id": uid, "name": name, "email": email}})


@app.post("/api/login")
def login():
    d = request.get_json(silent=True) or {}
    email = (d.get("email") or "").strip().lower()
    pw = d.get("password") or ""
    u = db.get_user_by_email(email)
    if not u or not check_password_hash(u["pw_hash"], pw):
        return jsonify({"error": "invalid"}), 401
    return jsonify({"token": make_token(u["id"]), "user": {"id": u["id"], "name": u["name"], "email": u["email"]}})


@app.get("/api/me")
def me():
    u, err = require_auth()
    if err:
        return err
    return jsonify({"user": u})


@app.get("/api/results")
def get_results():
    u, err = require_auth()
    if err:
        return err
    return jsonify({"results": db.list_results(u["id"])})


@app.post("/api/results")
def post_result():
    u, err = require_auth()
    if err:
        return err
    d = request.get_json(silent=True) or {}
    code = (d.get("code") or "")[:8]
    scores = d.get("scores") or {}
    if not code or not isinstance(scores, dict):
        return jsonify({"error": "bad_input"}), 400
    db.add_result(u["id"], code, scores)
    return jsonify({"ok": True})


@app.get("/api/favorites")
def get_favorites():
    u, err = require_auth()
    if err:
        return err
    return jsonify({"favorites": db.list_favorites(u["id"])})


@app.post("/api/favorites")
def post_favorite():
    u, err = require_auth()
    if err:
        return err
    d = request.get_json(silent=True) or {}
    pid = (d.get("profession_id") or "").strip()[:64]
    if not pid:
        return jsonify({"error": "bad_input"}), 400
    return jsonify({"favorites": db.toggle_favorite(u["id"], pid)})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", "5000")), debug=True)
