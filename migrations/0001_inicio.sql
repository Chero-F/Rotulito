CREATE TABLE compras (
  id TEXT PRIMARY KEY,
  datos TEXT NOT NULL,               -- nombre, grado, escuela, dibujo, letra y materias
  estado TEXT NOT NULL DEFAULT 'pendiente', -- pendiente, pagada, devuelta
  precio INTEGER NOT NULL,
  pago_id TEXT,
  mail TEXT,
  creada TEXT NOT NULL,
  pagada TEXT,
  bajadas INTEGER NOT NULL DEFAULT 0,
  primera_bajada TEXT,
  revisada INTEGER NOT NULL DEFAULT 0 -- última consulta a Mercado Pago, en milisegundos
);
CREATE INDEX compras_creada ON compras (creada);
CREATE TABLE pedidos (
  id TEXT PRIMARY KEY,
  tipo TEXT NOT NULL,                -- dibujo, sala, otro, aviso
  datos TEXT NOT NULL,
  estado TEXT NOT NULL DEFAULT 'nuevo',
  fecha TEXT NOT NULL
);
CREATE INDEX pedidos_fecha ON pedidos (fecha);
CREATE TABLE arrepentimientos (
  codigo TEXT PRIMARY KEY,
  datos TEXT NOT NULL,
  estado TEXT NOT NULL DEFAULT 'nuevo',
  fecha TEXT NOT NULL
);
