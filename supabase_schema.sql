-- ==============================================================
-- SCHEMA SUPABASE: TALLER DE RELACIONS DIGITALS RESPONSABLES (1r ESO)
-- IES BENIGASLÓ - PLATAFORMA EDUCATIVA INTERACTIVA
-- ==============================================================

-- 1. TAULA DE CLASSES D'OPTATIVA (Grups d'alumnes que coincideixen a l'aula)
CREATE TABLE IF NOT EXISTS classes (
    id TEXT PRIMARY KEY, -- 'BCE', 'FG', 'AD'
    nom TEXT NOT NULL,
    descripcio TEXT,
    professor TEXT NOT NULL,
    creat_el TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

INSERT INTO classes (id, nom, descripcio, professor) VALUES
('BCE', 'Classe B - C - E', 'Alumnes dels grups de referència 1r B, 1r C i 1r E', 'Jordi Daròs'),
('FG', 'Classe F - G', 'Alumnes dels grups de referència 1r F i 1r G', 'Jordi Daròs'),
('AD', 'Classe A - D', 'Alumnes dels grups de referència 1r A i 1r D', 'Alfonso')
ON CONFLICT (id) DO UPDATE SET nom = EXCLUDED.nom, professor = EXCLUDED.professor;

-- 2. TAULA DE GRUPS DE REFERÈNCIA (Grups d'origen de l'ESO)
CREATE TABLE IF NOT EXISTS grups (
    id TEXT PRIMARY KEY, -- '1B', '1C', '1E', '1F', '1G', '1A', '1D'
    classe_id TEXT REFERENCES classes(id) ON DELETE CASCADE,
    nom TEXT NOT NULL
);

INSERT INTO grups (id, classe_id, nom) VALUES
('1B', 'BCE', '1r ESO B'),
('1C', 'BCE', '1r ESO C'),
('1E', 'BCE', '1r ESO E'),
('1F', 'FG', '1r ESO F'),
('1G', 'FG', '1r ESO G'),
('1A', 'AD', '1r ESO A'),
('1D', 'AD', '1r ESO D')
ON CONFLICT (id) DO UPDATE SET nom = EXCLUDED.nom;

-- 3. TAULA D'ALUMNES (Identificació mitjançant NIA i contrasenya alfanumèrica - RGPD)
CREATE TABLE IF NOT EXISTS alumnes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nom_real TEXT, -- Nom i cognoms reals (privat, només visible pel professorat)
    nia TEXT UNIQUE, -- Número d'Identificació de l'Alumnat (usuari d'accés)
    password TEXT NOT NULL DEFAULT 'ies2026', -- Contrasenya alfanumèrica d'accés
    alies TEXT, -- Àlies públic per a rànquings (triat per l'alumne en primer accés)
    pin TEXT, -- PIN de compatibilitat
    classe_id TEXT REFERENCES classes(id) ON DELETE CASCADE,
    grup_id TEXT REFERENCES grups(id) ON DELETE CASCADE,
    avatar TEXT DEFAULT 'robot-1',
    onboarding_completat BOOLEAN DEFAULT FALSE, -- Cert quan l'alumne ha triat el seu àlies i avatar
    punts_totals INTEGER DEFAULT 0,
    punts_aules INTEGER DEFAULT 0, -- Punts sumats des d'Aules (Bloc 1, tasques especials, kahoots)
    meca_stats JSONB DEFAULT '{}'::jsonb,
    creat_el TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Assegurar columnes i migració si la taula ja existia prèviament
ALTER TABLE alumnes ALTER COLUMN alies DROP NOT NULL;
ALTER TABLE alumnes ADD COLUMN IF NOT EXISTS nom_real TEXT;
ALTER TABLE alumnes ADD COLUMN IF NOT EXISTS nia TEXT;
ALTER TABLE alumnes ADD COLUMN IF NOT EXISTS password TEXT DEFAULT 'ies2026';
ALTER TABLE alumnes ADD COLUMN IF NOT EXISTS pin TEXT;
ALTER TABLE alumnes ADD COLUMN IF NOT EXISTS onboarding_completat BOOLEAN DEFAULT FALSE;
ALTER TABLE alumnes ADD COLUMN IF NOT EXISTS punts_aules INTEGER DEFAULT 0;
ALTER TABLE alumnes ADD COLUMN IF NOT EXISTS meca_stats JSONB DEFAULT '{}'::jsonb;
CREATE UNIQUE INDEX IF NOT EXISTS uq_alumnes_nia ON alumnes(nia);

-- 4. TAULA DE CONFIGURACIÓ DE L'AULA (Obertura/tancament de reptes per classe)
CREATE TABLE IF NOT EXISTS configuracio_aula (
    classe_id TEXT PRIMARY KEY REFERENCES classes(id) ON DELETE CASCADE,
    reptes_oberts JSONB DEFAULT '["B2_R1"]'::jsonb,
    mecanografia_oberta BOOLEAN DEFAULT TRUE,
    actualitzat_el TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

INSERT INTO configuracio_aula (classe_id, reptes_oberts, mecanografia_oberta) VALUES
('BCE', '["B2_R1"]'::jsonb, TRUE),
('FG', '["B2_R1"]'::jsonb, TRUE),
('AD', '["B2_R1"]'::jsonb, TRUE)
ON CONFLICT (classe_id) DO UPDATE SET reptes_oberts = EXCLUDED.reptes_oberts, mecanografia_oberta = EXCLUDED.mecanografia_oberta;

-- 5. TAULA DE PROGRÉS DE REPTES (Puntuació i estat de cada activitat)
CREATE TABLE IF NOT EXISTS progres_reptes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    alumne_id UUID REFERENCES alumnes(id) ON DELETE CASCADE,
    bloc_id TEXT NOT NULL,
    repte_id TEXT NOT NULL,
    punts INTEGER DEFAULT 0,
    completat BOOLEAN DEFAULT FALSE,
    respostes JSONB DEFAULT '{}'::jsonb,
    actualitzat_el TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    CONSTRAINT uq_alumne_repte UNIQUE(alumne_id, repte_id)
);

-- 6. TAULA DE RECORDS DE MECANOGRAFIA (Rànquing de teclat)
CREATE TABLE IF NOT EXISTS mecanografia_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    alumne_id UUID REFERENCES alumnes(id) ON DELETE CASCADE,
    llico_id TEXT NOT NULL,
    ppm INTEGER DEFAULT 0, -- Paraules per minut
    precisio NUMERIC(5,2) DEFAULT 100.00,
    punts INTEGER DEFAULT 0,
    creat_el TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- HABILITAR ACCESSOS PÚBLICS CONTROLATS (Per a ús a l'aula sense registre d'emails)
ALTER TABLE classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE grups ENABLE ROW LEVEL SECURITY;
ALTER TABLE alumnes ENABLE ROW LEVEL SECURITY;
ALTER TABLE configuracio_aula ENABLE ROW LEVEL SECURITY;
ALTER TABLE progres_reptes ENABLE ROW LEVEL SECURITY;
ALTER TABLE mecanografia_records ENABLE ROW LEVEL SECURITY;

-- Esborrar polítiques prèvies si ja existien per a evitar l'error 42710 en reexecutar
DROP POLICY IF EXISTS "Lectura pública classes" ON classes;
CREATE POLICY "Lectura pública classes" ON classes FOR SELECT USING (true);

DROP POLICY IF EXISTS "Lectura pública grups" ON grups;
CREATE POLICY "Lectura pública grups" ON grups FOR SELECT USING (true);

DROP POLICY IF EXISTS "Lectura pública alumnes" ON alumnes;
CREATE POLICY "Lectura pública alumnes" ON alumnes FOR SELECT USING (true);

DROP POLICY IF EXISTS "Inserció/Modificació alumnes" ON alumnes;
CREATE POLICY "Inserció/Modificació alumnes" ON alumnes FOR ALL USING (true);

DROP POLICY IF EXISTS "Lectura configuracio" ON configuracio_aula;
CREATE POLICY "Lectura configuracio" ON configuracio_aula FOR SELECT USING (true);

DROP POLICY IF EXISTS "Actualitzacio configuracio" ON configuracio_aula;
CREATE POLICY "Actualitzacio configuracio" ON configuracio_aula FOR ALL USING (true);

DROP POLICY IF EXISTS "Gestio progres alumnes" ON progres_reptes;
CREATE POLICY "Gestio progres alumnes" ON progres_reptes FOR ALL USING (true);

DROP POLICY IF EXISTS "Gestio mecanografia" ON mecanografia_records;
CREATE POLICY "Gestio mecanografia" ON mecanografia_records FOR ALL USING (true);
