# db-seed

Dados de teste para praticar indexação: 100.000 produtos.

- `schema.sql` — `CREATE TABLE products (...)`, sem nenhum índice (além da PK).
- `products.csv` — 100.000 linhas geradas por `generate.mjs`.
- `generate.mjs` — regenera o CSV (`node db-seed/generate.mjs`). Usa PRNG com seed fixa, então o resultado é sempre o mesmo.

## Importar

**PostgreSQL**

```sql
\i db-seed/schema.sql
\copy products FROM 'db-seed/products.csv' WITH (FORMAT csv, HEADER true);
```

**MySQL**

```sql
SOURCE db-seed/schema.sql;
LOAD DATA LOCAL INFILE 'db-seed/products.csv'
INTO TABLE products
FIELDS TERMINATED BY ',' OPTIONALLY ENCLOSED BY '"'
LINES TERMINATED BY '\n'
IGNORE 1 ROWS;
```

**SQLite**

```sql
.read db-seed/schema.sql
.mode csv
.import --skip 1 db-seed/products.csv products
```

## Colunas pensadas para exercícios de índice

- `sku` — alta cardinalidade, candidata a índice único.
- `category` — baixa cardinalidade (~15 valores).
- `brand` — cardinalidade média (~40 valores).
- `price`, `stock_quantity`, `created_at` — boas para consultas por faixa (`BETWEEN`, `>`, ordenação).
- `is_active` — cardinalidade muito baixa (90% `true`), boa para índice parcial.
