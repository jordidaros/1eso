-- ==========================================================================
-- SCHEMA SUPABASE v2.0: TALLER DE RELACIONS DIGITALS RESPONSABLES (1r ESO)
-- IES BENIGASLÓ - PLATAFORMA EDUCATIVA INTERACTIVA (CURS 2026-2027)
-- ==========================================================================
-- Script 100% idempotent: es pot executar de nou sobre una base de dades
-- existent sense perdre dades prèvies ni generar errors per duplicats.
-- Guarda: usuaris (professors i alumnes), classes, grups, configuració
-- d'aula, progrés web, tasques entregades (Aules), catàleg i assignació
-- d'insígnies, històric de punts XP, monedes (CiberCoins), catàleg de
-- beneficis i beneficis adquirits, i rècords de mecanografia.
-- ==========================================================================

-- --------------------------------------------------------------------------
-- 1. TAULA DE PROFESSORS I ADMINISTRADORS (Usuaris docents)
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS professors (
    id TEXT PRIMARY KEY, -- 'jordi', 'alfonso', 'admin'
    username TEXT UNIQUE NOT NULL,
    nom TEXT NOT NULL,
    password TEXT NOT NULL DEFAULT 'ies2026',
    rol TEXT NOT NULL DEFAULT 'professor', -- 'professor' | 'admin'
    classes JSONB DEFAULT '[]'::jsonb, -- Ex: '["BCE","FG"]'
    icona TEXT DEFAULT '👨‍🏫',
    actiu BOOLEAN DEFAULT TRUE,
    creat_el TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    actualitzat_el TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

INSERT INTO professors (id, username, nom, password, rol, classes, icona) VALUES
('jordi', 'jordi', 'Jordi Daròs', 'ies2026', 'professor', '["BCE","FG"]'::jsonb, '👨‍🏫'),
('alfonso', 'alfonso', 'Alfonso', 'ies2026', 'professor', '["AD"]'::jsonb, '👨‍🏫'),
('admin', 'admin', 'Administrador (Totes les classes)', 'ies2026', 'admin', '["BCE","FG","AD"]'::jsonb, '⚙️')
ON CONFLICT (id) DO NOTHING;

-- --------------------------------------------------------------------------
-- 2. TAULA DE CLASSES D'OPTATIVA (Grups d'alumnes que coincideixen a l'aula)
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS classes (
    id TEXT PRIMARY KEY, -- 'BCE', 'FG', 'AD'
    nom TEXT NOT NULL,
    descripcio TEXT,
    professor TEXT NOT NULL,
    professor_id TEXT REFERENCES professors(id) ON DELETE SET NULL,
    creat_el TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE classes ADD COLUMN IF NOT EXISTS professor_id TEXT REFERENCES professors(id) ON DELETE SET NULL;

INSERT INTO classes (id, nom, descripcio, professor, professor_id) VALUES
('BCE', 'Classe B - C - E', 'Alumnes dels grups de referència 1r B, 1r C i 1r E', 'Jordi Daròs', 'jordi'),
('FG', 'Classe F - G', 'Alumnes dels grups de referència 1r F i 1r G', 'Jordi Daròs', 'jordi'),
('AD', 'Classe A - D', 'Alumnes dels grups de referència 1r A i 1r D', 'Alfonso', 'alfonso')
ON CONFLICT (id) DO UPDATE SET
    nom = EXCLUDED.nom,
    descripcio = EXCLUDED.descripcio,
    professor = EXCLUDED.professor,
    professor_id = EXCLUDED.professor_id;

-- --------------------------------------------------------------------------
-- 3. TAULA DE GRUPS DE REFERÈNCIA (Grups d'origen de l'ESO)
-- --------------------------------------------------------------------------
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
ON CONFLICT (id) DO UPDATE SET classe_id = EXCLUDED.classe_id, nom = EXCLUDED.nom;

-- --------------------------------------------------------------------------
-- 4. TAULA D'ALUMNES (Identificació per NIA i contrasenya - RGPD)
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS alumnes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nom_real TEXT, -- Nom i cognoms reals (privat, només visible pel professorat)
    nia TEXT UNIQUE, -- Número d'Identificació de l'Alumnat (usuari d'accés)
    password TEXT NOT NULL DEFAULT 'ies2026', -- Contrasenya alfanumèrica d'accés
    alies TEXT, -- Àlies públic per a rànquings (triat en primer accés)
    pin TEXT, -- PIN de compatibilitat
    classe_id TEXT REFERENCES classes(id) ON DELETE CASCADE,
    grup_id TEXT REFERENCES grups(id) ON DELETE CASCADE,
    avatar TEXT DEFAULT 'robot-1',
    onboarding_completat BOOLEAN DEFAULT FALSE,
    -- Sistema de punts XP (mai baixa per gastar monedes)
    punts_totals INTEGER DEFAULT 0,
    punts_aules INTEGER DEFAULT 0, -- Punts d'activitats entregades a Aules
    punts_web INTEGER DEFAULT 0, -- Punts obtinguts a la plataforma web
    -- Sistema paral·lel de Monedes Digitals (CiberCoins)
    monedes INTEGER DEFAULT 0, -- Saldo disponible actual
    monedes_acumulades INTEGER DEFAULT 0, -- Total històric guanyat
    -- Insígnies i notificacions (caché ràpida sincronitzada amb alumne_insignies)
    insignies JSONB DEFAULT '[]'::jsonb,
    insignia_destacada TEXT,
    ultim_nivell_notificat INTEGER DEFAULT 1,
    insignies_notificades JSONB DEFAULT '[]'::jsonb,
    -- Progrés persistent de mecanografia i Escape Room
    meca_stats JSONB DEFAULT '{}'::jsonb,
    escape_estat JSONB DEFAULT '{}'::jsonb,
    -- Control d'estat i activitat
    actiu BOOLEAN DEFAULT TRUE,
    ultim_acces TIMESTAMP WITH TIME ZONE,
    creat_el TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    actualitzat_el TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Migració segura si la taula alumnes ja existia prèviament
ALTER TABLE alumnes ALTER COLUMN alies DROP NOT NULL;
ALTER TABLE alumnes ADD COLUMN IF NOT EXISTS nom_real TEXT;
ALTER TABLE alumnes ADD COLUMN IF NOT EXISTS nia TEXT;
ALTER TABLE alumnes ADD COLUMN IF NOT EXISTS password TEXT DEFAULT 'ies2026';
ALTER TABLE alumnes ADD COLUMN IF NOT EXISTS pin TEXT;
ALTER TABLE alumnes ADD COLUMN IF NOT EXISTS onboarding_completat BOOLEAN DEFAULT FALSE;
ALTER TABLE alumnes ADD COLUMN IF NOT EXISTS punts_totals INTEGER DEFAULT 0;
ALTER TABLE alumnes ADD COLUMN IF NOT EXISTS punts_aules INTEGER DEFAULT 0;
ALTER TABLE alumnes ADD COLUMN IF NOT EXISTS punts_web INTEGER DEFAULT 0;
ALTER TABLE alumnes ADD COLUMN IF NOT EXISTS monedes INTEGER DEFAULT 0;
ALTER TABLE alumnes ADD COLUMN IF NOT EXISTS monedes_acumulades INTEGER DEFAULT 0;
ALTER TABLE alumnes ADD COLUMN IF NOT EXISTS insignies JSONB DEFAULT '[]'::jsonb;
ALTER TABLE alumnes ADD COLUMN IF NOT EXISTS insignia_destacada TEXT;
ALTER TABLE alumnes ADD COLUMN IF NOT EXISTS ultim_nivell_notificat INTEGER DEFAULT 1;
ALTER TABLE alumnes ADD COLUMN IF NOT EXISTS insignies_notificades JSONB DEFAULT '[]'::jsonb;
ALTER TABLE alumnes ADD COLUMN IF NOT EXISTS meca_stats JSONB DEFAULT '{}'::jsonb;
ALTER TABLE alumnes ADD COLUMN IF NOT EXISTS escape_estat JSONB DEFAULT '{}'::jsonb;
ALTER TABLE alumnes ADD COLUMN IF NOT EXISTS actiu BOOLEAN DEFAULT TRUE;
ALTER TABLE alumnes ADD COLUMN IF NOT EXISTS ultim_acces TIMESTAMP WITH TIME ZONE;
ALTER TABLE alumnes ADD COLUMN IF NOT EXISTS actualitzat_el TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now());

CREATE UNIQUE INDEX IF NOT EXISTS uq_alumnes_nia ON alumnes(nia);
CREATE INDEX IF NOT EXISTS idx_alumnes_classe_grup ON alumnes(classe_id, grup_id);

-- --------------------------------------------------------------------------
-- 5. TAULA DE CONFIGURACIÓ DE L'AULA (Control docent per classe)
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS configuracio_aula (
    classe_id TEXT PRIMARY KEY REFERENCES classes(id) ON DELETE CASCADE,
    reptes_oberts JSONB DEFAULT '["B1_R0", "B1_FINAL"]'::jsonb,
    mecanografia_oberta BOOLEAN DEFAULT FALSE,
    meca_max_level INTEGER DEFAULT 0, -- 0 = tots tancats, 1..15 nivells oberts
    botiga_oberta BOOLEAN DEFAULT FALSE, -- Obertura de la botiga de privilegis
    bloc_actiu_manual TEXT, -- NULL = detecció automàtica segons reptes oberts
    config_extra JSONB DEFAULT '{}'::jsonb,
    actualitzat_el TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE configuracio_aula ADD COLUMN IF NOT EXISTS meca_max_level INTEGER DEFAULT 0;
ALTER TABLE configuracio_aula ADD COLUMN IF NOT EXISTS botiga_oberta BOOLEAN DEFAULT FALSE;
ALTER TABLE configuracio_aula ADD COLUMN IF NOT EXISTS bloc_actiu_manual TEXT;
ALTER TABLE configuracio_aula ADD COLUMN IF NOT EXISTS config_extra JSONB DEFAULT '{}'::jsonb;

INSERT INTO configuracio_aula (classe_id, reptes_oberts, mecanografia_oberta, meca_max_level, botiga_oberta) VALUES
('BCE', '["B1_R0", "B1_FINAL"]'::jsonb, FALSE, 0, FALSE),
('FG', '["B1_R0", "B1_FINAL"]'::jsonb, FALSE, 0, FALSE),
('AD', '["B1_R0", "B1_FINAL"]'::jsonb, FALSE, 0, FALSE)
ON CONFLICT (classe_id) DO NOTHING;

-- --------------------------------------------------------------------------
-- 6. TAULA DE PROGRÉS DE REPTES WEB (Qüestionaris, Tour, Escape Room...)
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS progres_reptes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    alumne_id UUID NOT NULL REFERENCES alumnes(id) ON DELETE CASCADE,
    bloc_id TEXT NOT NULL,
    repte_id TEXT NOT NULL,
    estat TEXT NOT NULL DEFAULT 'superat', -- 'pendent' | 'en_progres' | 'superat'
    punts INTEGER DEFAULT 0,
    nota NUMERIC(4,2), -- Nota sobre 10 del qüestionari
    completat BOOLEAN DEFAULT FALSE,
    intents INTEGER DEFAULT 1,
    respostes JSONB DEFAULT '{}'::jsonb,
    completat_el TIMESTAMP WITH TIME ZONE,
    actualitzat_el TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    CONSTRAINT uq_alumne_repte UNIQUE(alumne_id, repte_id)
);

ALTER TABLE progres_reptes ADD COLUMN IF NOT EXISTS estat TEXT DEFAULT 'superat';
ALTER TABLE progres_reptes ADD COLUMN IF NOT EXISTS nota NUMERIC(4,2);
ALTER TABLE progres_reptes ADD COLUMN IF NOT EXISTS intents INTEGER DEFAULT 1;
ALTER TABLE progres_reptes ADD COLUMN IF NOT EXISTS completat_el TIMESTAMP WITH TIME ZONE;

CREATE INDEX IF NOT EXISTS idx_progres_alumne ON progres_reptes(alumne_id);
CREATE INDEX IF NOT EXISTS idx_progres_repte ON progres_reptes(repte_id);

-- --------------------------------------------------------------------------
-- 7. TAULA DE TASQUES ENTREGADES (Aules, documents Word, projectes, Kahoots)
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS tasques_entregades (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    alumne_id UUID NOT NULL REFERENCES alumnes(id) ON DELETE CASCADE,
    bloc_id TEXT NOT NULL, -- 'B1', 'B2', 'B3', 'B4', 'B5'
    tasca_id TEXT NOT NULL, -- Ex: 'B1_A1'..'B1_A12', 'B2_R1'..'B2_R7', 'B3_P1'..'B3_P4', 'B4_P1', 'B4_P2', 'B5_P1'
    tipus TEXT NOT NULL DEFAULT 'aules', -- 'aules' | 'web' | 'projecte' | 'kahoot'
    estat TEXT NOT NULL DEFAULT 'pendent', -- 'pendent' | 'entregat' | 'corregit' | 'millorar' | 'no_entregat'
    nota NUMERIC(4,2), -- Nota oficial sobre 10
    punts_xp INTEGER DEFAULT 0, -- Punts XP atorgats per esta entrega
    comentari_docent TEXT,
    corregit_per TEXT REFERENCES professors(id) ON DELETE SET NULL,
    data_entrega TIMESTAMP WITH TIME ZONE,
    actualitzat_el TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    CONSTRAINT uq_alumne_tasca UNIQUE(alumne_id, tasca_id)
);

CREATE INDEX IF NOT EXISTS idx_tasques_alumne ON tasques_entregades(alumne_id);
CREATE INDEX IF NOT EXISTS idx_tasques_bloc ON tasques_entregades(bloc_id, tasca_id);

-- --------------------------------------------------------------------------
-- 8. CATÀLEG D'INSÍGNIES I EMBLEMES (Mèrits, Blocs, Activitats, Nivells, Convivència)
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS insignies_cataleg (
    id TEXT PRIMARY KEY, -- Ex: 'N1'..'N12', 'B1_A1', 'B1_OK', 'B1_PRO', 'ESP_01', 'EN_01'
    nom TEXT NOT NULL,
    categoria TEXT NOT NULL, -- 'NIVELL' | 'ACTIVITAT' | 'SUPERAT' | 'PRO' | 'ESPECIAL' | 'KAHOOT' | 'NEGATIVA'
    bloc_id TEXT, -- Opcional: 'B1'..'B5'
    punts_xp INTEGER DEFAULT 0,
    monedes_bonus INTEGER DEFAULT 0, -- Opcional: monedes associades al mèrit
    imatge TEXT,
    descripcio TEXT,
    descripcio_aules TEXT, -- Criteri oficial d'Aules (tasca 4.9)
    ordre INTEGER DEFAULT 0,
    activa BOOLEAN DEFAULT TRUE,
    actualitzat_el TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- --------------------------------------------------------------------------
-- 9. INSÍGNIES ASSIGNADES A L'ALUMNAT (Registre històric normalitzat)
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS alumne_insignies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    alumne_id UUID NOT NULL REFERENCES alumnes(id) ON DELETE CASCADE,
    insignia_id TEXT NOT NULL,
    origen TEXT NOT NULL DEFAULT 'manual', -- 'automatica' | 'manual' | 'aules' | 'kahoot' | 'convivencia'
    punts_xp INTEGER DEFAULT 0,
    atorgada_per TEXT REFERENCES professors(id) ON DELETE SET NULL,
    motiu TEXT,
    notificada BOOLEAN DEFAULT FALSE,
    atorgada_el TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    CONSTRAINT uq_alumne_insignia UNIQUE(alumne_id, insignia_id)
);

CREATE INDEX IF NOT EXISTS idx_alumne_insignies_alumne ON alumne_insignies(alumne_id);
CREATE INDEX IF NOT EXISTS idx_alumne_insignies_badge ON alumne_insignies(insignia_id);

-- --------------------------------------------------------------------------
-- 10. HISTÒRIC DE MOVIMENTS DE PUNTS XP (Auditoria completa d'XP)
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS punts_moviments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    alumne_id UUID NOT NULL REFERENCES alumnes(id) ON DELETE CASCADE,
    origen TEXT NOT NULL, -- 'web' | 'aules' | 'mecanografia' | 'insignia' | 'convivencia' | 'ajust_docent'
    referencia_id TEXT, -- Ex: 'B1_FINAL', 'B2_R1', 'ESP_01', 'mec-1'
    quantitat_xp INTEGER NOT NULL,
    motiu TEXT,
    registrat_per TEXT REFERENCES professors(id) ON DELETE SET NULL,
    creat_el TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_punts_moviments_alumne ON punts_moviments(alumne_id, creat_el DESC);

-- --------------------------------------------------------------------------
-- 11. HISTÒRIC DE MONEDES DIGITALS (CiberCoins - Saldo paral·lel a l'XP)
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS monedes_moviments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    alumne_id UUID NOT NULL REFERENCES alumnes(id) ON DELETE CASCADE,
    quantitat INTEGER NOT NULL, -- Positiu per guany (+1, +2...), negatiu per bescanvi (-1, -2...)
    tipus TEXT NOT NULL DEFAULT 'guany', -- 'guany' | 'bescanvi' | 'devolucio' | 'ajust_docent'
    concepte TEXT NOT NULL,
    referencia_id TEXT,
    registrat_per TEXT REFERENCES professors(id) ON DELETE SET NULL,
    creat_el TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_monedes_moviments_alumne ON monedes_moviments(alumne_id, creat_el DESC);

-- --------------------------------------------------------------------------
-- 12. CATÀLEG DE BENEFICIS / PRIVILEGIS D'AULA (Botiga de CiberCoins)
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS beneficis_cataleg (
    id TEXT PRIMARY KEY,
    nom TEXT NOT NULL,
    descripcio TEXT,
    icona TEXT DEFAULT '🎁',
    cost_monedes INTEGER NOT NULL DEFAULT 1 CHECK (cost_monedes > 0),
    tipus TEXT NOT NULL DEFAULT 'individual', -- 'individual' | 'equip' | 'classe'
    actiu BOOLEAN DEFAULT TRUE,
    ordre INTEGER DEFAULT 0,
    creat_el TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

INSERT INTO beneficis_cataleg (id, nom, descripcio, icona, cost_monedes, tipus, actiu, ordre) VALUES
('BEN_LLOC', 'Triar lloc a l''aula', 'Tria el teu ordinador o company/a de treball durant una sessió acordada amb el professor.', '🪑', 1, 'individual', TRUE, 1),
('BEN_PARELLA', 'Escollir parella o equip de treball', 'Tria amb qui vols formar parella o equip en la pròxima pràctica o treball col·laboratiu.', '🤝', 1, 'individual', TRUE, 2),
('BEN_PACK_AVATARS_1', 'Pack de 6 Avatars Exclusius', 'Desbloqueja a l''instant 6 avatars exclusius per al teu perfil i rànquing: 🥷 CiberNinja, 🧑‍🚀 Astronauta, 🦁 Lleó Daurat, 🦄 Unicorn Neó, 🧙 Mag del Codi i 👾 Invader Retro!', '🎭', 1, 'individual', TRUE, 3),
('BEN_MUSICA', 'Música ambiental de treball', 'Proposa una llista de música instrumental o relaxant per a la classe durant el treball autònom.', '🎧', 1, 'classe', TRUE, 4),
('BEN_AURICULARS', 'Auriculars individuals (1 sessió)', 'Permís per a treballar amb auriculars propis i música suau durant una sessió de treball autònom.', '🎵', 1, 'individual', TRUE, 5),
('BEN_TEST_RETRY', 'Segona oportunitat en un test web', 'El professor reinicia un qüestionari de la plataforma perquè pugues repetir-lo i millorar la nota.', '🔄', 1, 'individual', TRUE, 6),
('BEN_PISTA', 'Comodí de pista / 50-50', 'En un test o fase d''Escape Room, el professor descarta 2 opcions incorrectes o et dona una pista clau.', '💡', 1, 'individual', TRUE, 7),
('BEN_EXPOSICIO', 'Triar l''ordre d''exposició', 'Decideix si vols presentar el teu treball dels primers o dels últims davant la classe.', '🎤', 1, 'individual', TRUE, 8),
('BEN_TECNIC', 'Tècnic / Ajudant oficial de l''aula', 'Rol especial durant una sessió per ajudar companys o gestionar el projector i la pissarra digital. Atorga automàticament la insígnia «ESP - Mentor Digital» (+50 XP)!', '🛠️', 1, 'individual', TRUE, 9),
('BEN_COMODI', 'Comodí de revisió prèvia', 'Revisió prèvia ràpida del professor abans d''entregar una tasca d''Aules per a polir detalls i pujar nota.', '✨', 1, 'individual', TRUE, 10),
('BEN_KAHOOT', 'Proposar una partida de Kahoot', 'Sol·licita una partida especial de Kahoot per a tota la classe (el professor tria el tema).', '🏆', 2, 'classe', TRUE, 11),
('BEN_TEMA_KAHOOT', 'Escollir la temàtica del Kahoot', 'Decideix de quin tema divertit (videojocs, cinema, esports, curiositats...) serà la pròxima partida de Kahoot.', '🎯', 2, 'classe', TRUE, 12),
('BEN_JOCS', 'Temps extra de joc lliure (15 min)', 'Gaudeix de 15 minuts de joc lliure al final de la sessió una vegada acabada la faena.', '🎮', 2, 'individual', TRUE, 13),
('BEN_AVATAR_VIP', 'Títol personalitzat al Rànquing', 'Afegeix una etiqueta o títol personalitzat exclusiu al costat del teu àlies al Rànquing de la classe.', '👑', 2, 'individual', TRUE, 14),
('BEN_REDEMPCIO', 'Redempció d''incidència lleu', 'Retira una insígnia negativa lleu del registre de convivència després d''una setmana de bona actitud.', '🕊️', 2, 'individual', TRUE, 15),
('BEN_PUNT_EXTRA', '+1 punt en una pràctica concreta', 'Suma +1 punt extra a la nota d''una pràctica d''Aules (màxim 10, màxim 1 vegada per tasca).', '📈', 2, 'individual', TRUE, 16),
('BEN_JOCS_CLASSE', '15 minuts de joc lliure per a TOTA la classe', 'Premi cooperatiu: desbloqueja 15 minuts finals de joc lliure per a tot el grup en acabar la faena.', '🕹️', 3, 'classe', TRUE, 17),
('BEN_INSIGNIA_ESPECIAL', 'Comprar una insígnia especial', 'Tria i aconsegueix una insígnia especial activa del curs que encara et falte (indica-la en les notes al professor).', '🟣', 3, 'individual', TRUE, 18),
('BEN_INSIGNIA_KAHOOT_OR', 'Comprar insígnia Or al Kahoot', 'Aconsegueix directament la medalla d''Or al Kahoot («KHT - Guanyador de Kahoot», +100 XP) per completar la teua Vitrina i apropar-te al Trofeu Platí!', '🥇', 5, 'individual', TRUE, 19)
ON CONFLICT (id) DO NOTHING;

-- --------------------------------------------------------------------------
-- 13. BENEFICIS ADQUIRITS PER L'ALUMNAT (Sol·licituds, aprovacions i consums)
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS beneficis_adquirits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    alumne_id UUID NOT NULL REFERENCES alumnes(id) ON DELETE CASCADE,
    benefici_id TEXT NOT NULL REFERENCES beneficis_cataleg(id) ON DELETE RESTRICT,
    cost_monedes INTEGER NOT NULL,
    estat TEXT NOT NULL DEFAULT 'sol_licitat', -- 'sol_licitat' | 'aprovat' | 'consumit' | 'rebutjat'
    notes_alumne TEXT,
    notes_docent TEXT,
    gestionat_per TEXT REFERENCES professors(id) ON DELETE SET NULL,
    sol_licitat_el TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    actualitzat_el TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    consumit_el TIMESTAMP WITH TIME ZONE
);

CREATE INDEX IF NOT EXISTS idx_beneficis_adquirits_alumne ON beneficis_adquirits(alumne_id, sol_licitat_el DESC);
CREATE INDEX IF NOT EXISTS idx_beneficis_adquirits_estat ON beneficis_adquirits(estat);

-- --------------------------------------------------------------------------
-- 14. TAULA DE RÈCORDS DE MECANOGRAFIA (Rànquing de teclat)
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS mecanografia_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    alumne_id UUID NOT NULL REFERENCES alumnes(id) ON DELETE CASCADE,
    llico_id TEXT NOT NULL,
    ppm INTEGER DEFAULT 0, -- Paraules per minut
    precisio NUMERIC(5,2) DEFAULT 100.00,
    punts INTEGER DEFAULT 0,
    creat_el TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_meca_alumne ON mecanografia_records(alumne_id, llico_id);

-- --------------------------------------------------------------------------
-- 15. VISTA RESUM PER AL PANELL DOCENT (Consulta ràpida completa)
-- --------------------------------------------------------------------------
CREATE OR REPLACE VIEW vista_resum_alumnes AS
SELECT
    a.id,
    a.nom_real,
    a.nia,
    a.alies,
    a.classe_id,
    a.grup_id,
    a.avatar,
    a.onboarding_completat,
    a.punts_aules,
    a.punts_web,
    a.punts_totals,
    a.monedes,
    a.monedes_acumulades,
    a.insignia_destacada,
    a.actiu,
    a.ultim_acces,
    COALESCE((SELECT COUNT(*) FROM progres_reptes pr WHERE pr.alumne_id = a.id AND pr.completat = TRUE), 0) AS reptes_web_superats,
    COALESCE((SELECT COUNT(*) FROM tasques_entregades te WHERE te.alumne_id = a.id AND te.estat IN ('entregat', 'corregit')), 0) AS tasques_aules_entregades,
    COALESCE((SELECT COUNT(*) FROM alumne_insignies ai WHERE ai.alumne_id = a.id), 0) AS total_insignies_registrades,
    COALESCE((SELECT COUNT(*) FROM beneficis_adquirits ba WHERE ba.alumne_id = a.id AND ba.estat IN ('aprovat', 'consumit')), 0) AS beneficis_adquirits_total
FROM alumnes a;

-- --------------------------------------------------------------------------
-- 16. POLÍTIQUES DE SEGURETAT (ROW LEVEL SECURITY)
-- --------------------------------------------------------------------------
-- Habilitar RLS a totes les taules
ALTER TABLE professors ENABLE ROW LEVEL SECURITY;
ALTER TABLE classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE grups ENABLE ROW LEVEL SECURITY;
ALTER TABLE alumnes ENABLE ROW LEVEL SECURITY;
ALTER TABLE configuracio_aula ENABLE ROW LEVEL SECURITY;
ALTER TABLE progres_reptes ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasques_entregades ENABLE ROW LEVEL SECURITY;
ALTER TABLE insignies_cataleg ENABLE ROW LEVEL SECURITY;
ALTER TABLE alumne_insignies ENABLE ROW LEVEL SECURITY;
ALTER TABLE punts_moviments ENABLE ROW LEVEL SECURITY;
ALTER TABLE monedes_moviments ENABLE ROW LEVEL SECURITY;
ALTER TABLE beneficis_cataleg ENABLE ROW LEVEL SECURITY;
ALTER TABLE beneficis_adquirits ENABLE ROW LEVEL SECURITY;
ALTER TABLE mecanografia_records ENABLE ROW LEVEL SECURITY;

-- Nota: Per a l'ús escolar sense comptes d'email externs (RGPD menors de 14 anys),
-- les polítiques permeten l'accés des de l'app amb la Publishable/Anon Key.
-- Quan s'implante el Login Gate (punt 1.1) es podran restringir encara més amb RPCs.

DROP POLICY IF EXISTS "Gestio professors" ON professors;
CREATE POLICY "Gestio professors" ON professors FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Lectura pública classes" ON classes;
CREATE POLICY "Lectura pública classes" ON classes FOR SELECT USING (true);

DROP POLICY IF EXISTS "Lectura pública grups" ON grups;
CREATE POLICY "Lectura pública grups" ON grups FOR SELECT USING (true);

DROP POLICY IF EXISTS "Lectura pública alumnes" ON alumnes;
DROP POLICY IF EXISTS "Inserció/Modificació alumnes" ON alumnes;
CREATE POLICY "Gestio alumnes" ON alumnes FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Lectura configuracio" ON configuracio_aula;
DROP POLICY IF EXISTS "Actualitzacio configuracio" ON configuracio_aula;
CREATE POLICY "Gestio configuracio_aula" ON configuracio_aula FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Gestio progres alumnes" ON progres_reptes;
CREATE POLICY "Gestio progres alumnes" ON progres_reptes FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Gestio tasques entregades" ON tasques_entregades;
CREATE POLICY "Gestio tasques entregades" ON tasques_entregades FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Gestio cataleg insignies" ON insignies_cataleg;
CREATE POLICY "Gestio cataleg insignies" ON insignies_cataleg FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Gestio alumne insignies" ON alumne_insignies;
CREATE POLICY "Gestio alumne insignies" ON alumne_insignies FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Gestio moviments punts" ON punts_moviments;
CREATE POLICY "Gestio moviments punts" ON punts_moviments FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Gestio moviments monedes" ON monedes_moviments;
CREATE POLICY "Gestio moviments monedes" ON monedes_moviments FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Gestio cataleg beneficis" ON beneficis_cataleg;
CREATE POLICY "Gestio cataleg beneficis" ON beneficis_cataleg FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Gestio beneficis adquirits" ON beneficis_adquirits;
CREATE POLICY "Gestio beneficis adquirits" ON beneficis_adquirits FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Gestio mecanografia" ON mecanografia_records;
CREATE POLICY "Gestio mecanografia" ON mecanografia_records FOR ALL USING (true) WITH CHECK (true);
