PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS inquiries (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  company TEXT,
  email TEXT NOT NULL,
  phone TEXT,
  project_type TEXT NOT NULL,
  budget TEXT,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new'
    CHECK (status IN ('new', 'contacted', 'closed')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS inquiries_status_created_at_idx
  ON inquiries (status, created_at DESC);

CREATE TABLE IF NOT EXISTS portfolio_projects (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  summary TEXT NOT NULL,
  result TEXT NOT NULL,
  accent TEXT NOT NULL DEFAULT 'blue'
    CHECK (accent IN ('forest', 'pink', 'blue')),
  published INTEGER NOT NULL DEFAULT 0
    CHECK (published IN (0, 1)),
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS portfolio_published_sort_idx
  ON portfolio_projects (published, sort_order, created_at DESC);

INSERT OR IGNORE INTO portfolio_projects (
  id,
  slug,
  title,
  category,
  summary,
  result,
  accent,
  published,
  sort_order
) VALUES
  (
    'demo-oliva',
    'oliva',
    'Oliva',
    'Restauracja',
    'Menu sezonowe, historia lokalu i szybkie zapytanie o stolik.',
    'Koncepcja demonstracyjna',
    'forest',
    1,
    10
  ),
  (
    'demo-flora',
    'flora',
    'Flora',
    'Pracownia kwiatowa',
    'Oferta bukietów i prosty katalog, który dobrze wygląda na telefonie.',
    'Koncepcja demonstracyjna',
    'pink',
    1,
    20
  ),
  (
    'demo-forma',
    'forma',
    'Forma',
    'Studio wnętrz',
    'Spokojne portfolio usług z wyraźnym formularzem pierwszego kontaktu.',
    'Koncepcja demonstracyjna',
    'blue',
    1,
    30
  );
