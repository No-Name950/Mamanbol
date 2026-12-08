-- ============================================================
--  MamanBol — PostgreSQL схемасы (pgAdmin арқылы іске қосыңыз)
--  1) pgAdmin-де жаңа база құрыңыз, мысалы: mamanbol
--  2) Query Tool-да осы файлды ашып, орындаңыз (Run / F5)
-- ============================================================

CREATE TABLE IF NOT EXISTS users (
    id         SERIAL PRIMARY KEY,
    name       TEXT        NOT NULL,
    email      TEXT        NOT NULL UNIQUE,
    pw_hash    TEXT        NOT NULL,
    created_at TIMESTAMP   NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS results (
    id         SERIAL PRIMARY KEY,
    user_id    INTEGER     NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    code       TEXT        NOT NULL,              -- RIASEC коды, мысалы "ICS"
    scores     JSONB       NOT NULL,              -- {"R":..,"I":..,...}
    created_at TIMESTAMP   NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS favorites (
    user_id       INTEGER  NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    profession_id TEXT     NOT NULL,              -- frontend-тегі мамандық id (мыс. "programmer")
    created_at    TIMESTAMP NOT NULL DEFAULT now(),
    PRIMARY KEY (user_id, profession_id)
);

CREATE INDEX IF NOT EXISTS idx_results_user ON results(user_id);
CREATE INDEX IF NOT EXISTS idx_favorites_user ON favorites(user_id);
