// Generates db-seed/products.csv with 100,000 rows.
// No dependencies: run with `node db-seed/generate.mjs`.

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROW_COUNT = 100_000;
const OUT_PATH = join(dirname(fileURLToPath(import.meta.url)), 'products.csv');

// Deterministic PRNG (mulberry32) so re-running produces the same dataset.
function mulberry32(seed) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = mulberry32(42);

const pick = (arr) => arr[Math.floor(rand() * arr.length)];
const randInt = (min, max) => Math.floor(rand() * (max - min + 1)) + min;
const randFloat = (min, max, decimals) => {
  const v = rand() * (max - min) + min;
  return Number(v.toFixed(decimals));
};

const categories = [
  'Eletronicos', 'Informatica', 'Celulares', 'Casa e Cozinha', 'Moveis',
  'Moda Masculina', 'Moda Feminina', 'Calcados', 'Esporte e Lazer',
  'Brinquedos', 'Livros', 'Beleza e Perfumaria', 'Ferramentas',
  'Pet Shop', 'Automotivo',
];

const brands = [
  'Nexus', 'Vortex', 'Zenith', 'Alpine', 'Solstice', 'Quantum', 'Meridian',
  'Orion', 'Cobalt', 'Ember', 'Lunar', 'Granite', 'Falcon', 'Horizon',
  'Cascade', 'Ironclad', 'Velvet', 'Amber', 'Frost', 'Titan', 'Nimbus',
  'Sable', 'Ridge', 'Marlow', 'Copper', 'Slate', 'Basil', 'Coral',
  'Onyx', 'Willow', 'Drift', 'Pioneer', 'Halcyon', 'Beacon', 'Thistle',
  'Vantage', 'Marble', 'Ember', 'Cedar', 'Pinnacle',
];

const productTypes = [
  'Fone de Ouvido', 'Cadeira', 'Mesa', 'Notebook', 'Smartphone', 'Camiseta',
  'Tenis', 'Mochila', 'Panela', 'Liquidificador', 'Bicicleta', 'Livro',
  'Boneco', 'Perfume', 'Furadeira', 'Racao', 'Pneu', 'Monitor', 'Teclado',
  'Mouse', 'Sofa', 'Luminaria', 'Relogio', 'Oculos', 'Jaqueta',
];

const variants = [
  'Pro', 'Lite', 'Max', 'Plus', 'Mini', 'Standard', 'Premium', 'Essential',
  'X', 'Ultra', '2.0', 'Classic', 'Compact', 'Advanced',
];

function pad(n, len) {
  return String(n).padStart(len, '0');
}

function randomDateWithinYears(years) {
  const now = Date.now();
  const past = now - years * 365 * 24 * 60 * 60 * 1000;
  const t = past + rand() * (now - past);
  return new Date(t).toISOString().slice(0, 19).replace('T', ' ');
}

function csvEscape(value) {
  const s = String(value);
  if (s.includes(',') || s.includes('"') || s.includes('\n')) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

const header = [
  'id', 'sku', 'name', 'description', 'category', 'brand', 'price',
  'stock_quantity', 'is_active', 'rating', 'weight_kg', 'created_at', 'updated_at',
];

const lines = [header.join(',')];

for (let id = 1; id <= ROW_COUNT; id++) {
  const category = pick(categories);
  const brand = pick(brands);
  const type = pick(productTypes);
  const variant = pick(variants);
  const name = `${brand} ${type} ${variant}`;
  const description = `${type} da linha ${brand}, categoria ${category}, versao ${variant}.`;
  const sku = `SKU-${pad(id, 8)}`;
  const price = randFloat(9.9, 4999.9, 2);
  const stock = randInt(0, 500);
  const isActive = rand() < 0.9 ? 'true' : 'false';
  const rating = randFloat(0, 5, 1);
  const weight = randFloat(0.05, 40, 3);
  const createdAt = randomDateWithinYears(3);
  const updatedAt = createdAt;

  lines.push([
    id,
    sku,
    csvEscape(name),
    csvEscape(description),
    category,
    brand,
    price,
    stock,
    isActive,
    rating,
    weight,
    createdAt,
    updatedAt,
  ].join(','));
}

writeFileSync(OUT_PATH, lines.join('\n') + '\n', 'utf8');
console.log(`Wrote ${ROW_COUNT} rows to ${OUT_PATH}`);
