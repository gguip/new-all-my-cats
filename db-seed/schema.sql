-- Products table for indexing practice.
-- Portable across PostgreSQL / MySQL / SQLite with minor tweaks noted inline.

CREATE TABLE products (
    id              INTEGER PRIMARY KEY,                 -- PostgreSQL/SQLite: fine as-is. MySQL: add AUTO_INCREMENT.
    sku             VARCHAR(20)    NOT NULL,              -- unique per row, high cardinality
    name            VARCHAR(200)   NOT NULL,              -- free text, good for LIKE / full-text index tests
    description     TEXT,
    category        VARCHAR(50)    NOT NULL,              -- ~15 distinct values, low cardinality
    brand           VARCHAR(50)    NOT NULL,              -- ~40 distinct values, medium cardinality
    price           DECIMAL(10,2)  NOT NULL,              -- range queries
    stock_quantity  INTEGER        NOT NULL,              -- range queries, many zeros
    is_active       BOOLEAN        NOT NULL DEFAULT TRUE, -- ~2 distinct values, very low cardinality
    rating          DECIMAL(2,1)   NOT NULL,              -- 0.0 - 5.0, discrete buckets
    weight_kg       DECIMAL(6,3)   NOT NULL,
    created_at      TIMESTAMP      NOT NULL,              -- spread over ~3 years, range/sort queries
    updated_at      TIMESTAMP      NOT NULL
);

-- No indexes created on purpose: add/drop them yourself while studying
-- (e.g. UNIQUE on sku, single-column on category/price/created_at,
-- composite on (category, price), partial on is_active = true, etc.)
-- and compare with EXPLAIN / EXPLAIN ANALYZE before and after.
