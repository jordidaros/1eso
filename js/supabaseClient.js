// Client d'integració amb Supabase (v2.0) amb fallback automàtic a emmagatzematge local
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export class SupabaseManager {
    constructor() {
        this.url = localStorage.getItem('rdr_supabase_url') || 'https://jxscssjkcnvjlilftdom.supabase.co';
        this.anonKey = localStorage.getItem('rdr_supabase_key') || 'sb_publishable_2S0Xwvte5naru5fIFt-Qrg_uvKw7MaW';
        this.client = null;
        this.isCloudActive = false;
        this.init();
    }

    isValidUuid(val) {
        return typeof val === 'string' && UUID_REGEX.test(val);
    }

    init() {
        if (this.url) {
            this.url = this.url.trim().replace(/\/rest\/v1\/?$/, '').replace(/\/+$/, '');
        }
        if (this.url && this.anonKey && window.supabase) {
            try {
                this.client = window.supabase.createClient(this.url, this.anonKey);
                this.isCloudActive = true;
                console.log('✅ Supabase connectat correctament');
            } catch(e) {
                console.warn('⚠️ Error inicialitzant Supabase, s\'usarà mode local', e);
                this.isCloudActive = false;
            }
        } else {
            this.isCloudActive = false;
        }
    }

    setCredentials(url, anonKey) {
        this.url = url.trim().replace(/\/rest\/v1\/?$/, '').replace(/\/+$/, '');
        this.anonKey = anonKey.trim();
        localStorage.setItem('rdr_supabase_url', this.url);
        localStorage.setItem('rdr_supabase_key', this.anonKey);
        this.init();
        return this.isCloudActive;
    }

    clearCredentials() {
        this.url = '';
        this.anonKey = '';
        localStorage.removeItem('rdr_supabase_url');
        localStorage.removeItem('rdr_supabase_key');
        this.client = null;
        this.isCloudActive = false;
    }

    async testConnection() {
        if (!window.supabase) {
            return { ok: false, error: 'No s\'ha pogut carregar la llibreria @supabase/supabase-js des d\'Internet. Comprova la connexió de xarxa.' };
        }
        if (!this.url || !this.anonKey) {
            return { ok: false, error: 'Falta introduir la URL o la clau API de Supabase.' };
        }
        if (!this.client) {
            return { ok: false, error: 'No s\'ha pogut inicialitzar el client de Supabase.' };
        }
        try {
            const { error } = await this.client
                .from('configuracio_aula')
                .select('classe_id')
                .limit(1);

            if (error) {
                if (error.code === 'PGRST116' || error.message?.includes('does not exist') || error.code === '42P01') {
                    return { ok: false, error: 'S\'ha connectat a Supabase, però la taula "configuracio_aula" no s\'ha trobat. Recorda executar l\'esquema a l\'SQL Editor de Supabase (fitxer supabase_schema.sql).' };
                }
                if (error.code === '401' || error.message?.includes('JWT') || error.message?.includes('apikey')) {
                    return { ok: false, error: 'La clau d\'API no és vàlida o no té permisos. Revisa la clau Publishable Key.' };
                }
                return { ok: false, error: error.message || 'Error consultant taules de Supabase.' };
            }
            return { ok: true };
        } catch(e) {
            return { ok: false, error: e.message || 'Error de xarxa en connectar amb Supabase.' };
        }
    }

    // ----------------------------------------------------------------------
    // 1. PROFESSORS (Usuaris docents i administradors)
    // ----------------------------------------------------------------------
    async getProfessors() {
        if (!this.isCloudActive || !this.client) return null;
        try {
            const { data, error } = await this.client
                .from('professors')
                .select('*')
                .eq('actiu', true);
            if (!error && Array.isArray(data) && data.length > 0) {
                return data.map(p => ({
                    id: p.id,
                    username: p.username,
                    nom: p.nom,
                    password: p.password,
                    rol: p.rol || 'professor',
                    classes: Array.isArray(p.classes) ? p.classes : [],
                    icon: p.icona || '👨‍🏫'
                }));
            }
        } catch(e) {
            console.warn('Error llegint professors de Supabase', e);
        }
        return null;
    }

    async saveProfessor(prof) {
        if (!this.isCloudActive || !this.client) return false;
        try {
            const { error } = await this.client
                .from('professors')
                .upsert({
                    id: prof.id,
                    username: prof.username,
                    nom: prof.nom,
                    password: prof.password,
                    rol: prof.rol || 'professor',
                    classes: prof.classes || [],
                    icona: prof.icon || prof.icona || '👨‍🏫',
                    actiu: prof.actiu !== false,
                    actualitzat_el: new Date().toISOString()
                }, { onConflict: 'id' });
            if (error) {
                console.warn('Error guardant professor a Supabase:', error);
                return false;
            }
            return true;
        } catch(e) {
            console.warn('Error de xarxa guardant professor', e);
            return false;
        }
    }

    // ----------------------------------------------------------------------
    // 2. ALUMNES (Perfil, XP, Monedes, Insígnies, Notificacions i Progrés)
    // ----------------------------------------------------------------------
    async getAlumnes() {
        if (!this.isCloudActive || !this.client) return null;
        try {
            const { data, error } = await this.client
                .from('alumnes')
                .select('*')
                .order('punts_totals', { ascending: false });
            if (!error && data) {
                return data
                    .filter(d => d.actiu !== false)
                    .map(d => ({
                        id: d.id,
                        nomReal: d.nom_real || '',
                        nia: d.nia || d.pin || '',
                        password: d.password || d.pin || 'ies1234',
                        alies: d.alies || '',
                        pin: d.pin || d.password || '',
                        classeId: d.classe_id,
                        grupId: d.grup_id,
                        avatar: d.avatar || 'robot-1',
                        onboardingCompletat: !!d.onboarding_completat,
                        punts: d.punts_totals || 0,
                        puntsAules: d.punts_aules || 0,
                        punts_aules: d.punts_aules || 0,
                        puntsWeb: d.punts_web || Math.max(0, (d.punts_totals || 0) - (d.punts_aules || 0)),
                        monedes: d.monedes || 0,
                        monedesAcumulades: d.monedes_acumulades || 0,
                        insignies: Array.isArray(d.insignies) ? d.insignies : [],
                        insigniaDestacada: d.insignia_destacada || null,
                        ultimNivellNotificat: d.ultim_nivell_notificat || 1,
                        insigniesNotificades: Array.isArray(d.insignies_notificades) ? d.insignies_notificades : [],
                        mecaStats: d.meca_stats || { maxLevel: 0, records: {} },
                        escapeEstat: d.escape_estat || {},
                        ultimAcces: d.ultim_acces || null
                    }));
            }
        } catch(e) {
            console.warn('Error llegint alumnes de Supabase', e);
        }
        return null;
    }

    async saveAlumne(alumne) {
        if (!this.isCloudActive || !this.client) return null;
        try {
            const puntsAules = typeof alumne.punts_aules === 'number'
                ? alumne.punts_aules
                : (typeof alumne.puntsAules === 'number' ? alumne.puntsAules : 0);
            const puntsTotals = alumne.punts || 0;
            const puntsWeb = Math.max(0, puntsTotals - puntsAules);

            const payload = {
                nom_real: alumne.nomReal || alumne.nom_real || '',
                nia: alumne.nia || alumne.pin || null,
                password: alumne.password || alumne.pin || 'ies2026',
                alies: alumne.alies || null,
                pin: alumne.pin || alumne.password || null,
                classe_id: alumne.classeId,
                grup_id: alumne.grupId,
                avatar: alumne.avatar || 'robot-1',
                onboarding_completat: !!alumne.onboardingCompletat,
                punts_totals: puntsTotals,
                punts_aules: puntsAules,
                punts_web: puntsWeb,
                monedes: alumne.monedes || 0,
                monedes_acumulades: alumne.monedesAcumulades || 0,
                insignies: Array.isArray(alumne.insignies) ? alumne.insignies : [],
                insignia_destacada: alumne.insigniaDestacada || null,
                ultim_nivell_notificat: alumne.ultimNivellNotificat || 1,
                insignies_notificades: Array.isArray(alumne.insigniesNotificades) ? alumne.insigniesNotificades : [],
                meca_stats: alumne.mecaStats || { maxLevel: 0, records: {} },
                escape_estat: alumne.escapeEstat || {},
                actualitzat_el: new Date().toISOString()
            };

            if (alumne.ultimAcces) {
                payload.ultim_acces = alumne.ultimAcces;
            }
            if (this.isValidUuid(alumne.id)) {
                payload.id = alumne.id;
            }

            const onConflictField = alumne.nia ? 'nia' : 'id';
            const { data, error } = await this.client
                .from('alumnes')
                .upsert(payload, { onConflict: onConflictField })
                .select();

            if (error) {
                console.error('Error pujant alumne a Supabase:', error);
                return null;
            }
            if (data && data[0]) {
                alumne.id = data[0].id;
                return data[0];
            }
        } catch(e) {
            console.warn('Error en xarxa Supabase guardant alumne', e);
        }
        return null;
    }

    async deleteAlumne(id) {
        if (!this.isCloudActive || !this.client || !this.isValidUuid(id)) return false;
        try {
            await this.client.from('alumnes').delete().eq('id', id);
            return true;
        } catch(e) {
            console.warn('Error esborrant alumne a Supabase', e);
        }
        return false;
    }

    // ----------------------------------------------------------------------
    // 3. PROGRÉS DE REPTES WEB (Qüestionaris, Tour, Escape Room...)
    // ----------------------------------------------------------------------
    async getProgresReptes() {
        if (!this.isCloudActive || !this.client) return null;
        try {
            const { data, error } = await this.client
                .from('progres_reptes')
                .select('*');
            if (!error && Array.isArray(data)) {
                const progressMap = {};
                data.forEach(row => {
                    if (!progressMap[row.alumne_id]) progressMap[row.alumne_id] = {};
                    progressMap[row.alumne_id][row.repte_id] = {
                        blocId: row.bloc_id,
                        completat: !!row.completat,
                        estat: row.estat || (row.completat ? 'superat' : 'en_progres'),
                        punts: row.punts || 0,
                        nota: row.nota !== null ? Number(row.nota) : null,
                        respostes: row.respostes || {},
                        data: row.completat_el || row.actualitzat_el
                    };
                });
                return progressMap;
            }
        } catch(e) {
            console.warn('Error llegint progres_reptes de Supabase', e);
        }
        return null;
    }

    async saveProgresRepte(alumneId, blocId, repteId, punts, completat, respostes = {}) {
        if (!this.isCloudActive || !this.client || !this.isValidUuid(alumneId)) return false;
        try {
            const nota = (respostes && typeof respostes.nota === 'number') ? respostes.nota : null;
            const now = new Date().toISOString();
            const { error } = await this.client
                .from('progres_reptes')
                .upsert({
                    alumne_id: alumneId,
                    bloc_id: blocId,
                    repte_id: repteId,
                    estat: completat ? 'superat' : 'en_progres',
                    punts: punts || 0,
                    nota: nota,
                    completat: !!completat,
                    respostes: respostes || {},
                    completat_el: completat ? now : null,
                    actualitzat_el: now
                }, { onConflict: 'alumne_id, repte_id' });
            if (error) console.warn('Error guardant progrés a Supabase:', error);
            return !error;
        } catch(e) {
            console.warn('Error guardant progrés a Supabase', e);
            return false;
        }
    }

    // ----------------------------------------------------------------------
    // 4. TASQUES ENTREGADES (Aules, Word, Projectes, Kahoots)
    // ----------------------------------------------------------------------
    async getTasquesEntregades() {
        if (!this.isCloudActive || !this.client) return null;
        try {
            const { data, error } = await this.client
                .from('tasques_entregades')
                .select('*');
            if (!error && Array.isArray(data)) {
                const map = {};
                data.forEach(row => {
                    if (!map[row.alumne_id]) map[row.alumne_id] = {};
                    map[row.alumne_id][row.tasca_id] = {
                        id: row.id,
                        blocId: row.bloc_id,
                        tascaId: row.tasca_id,
                        tipus: row.tipus,
                        estat: row.estat,
                        nota: row.nota !== null ? Number(row.nota) : null,
                        puntsXp: row.punts_xp || 0,
                        comentariDocent: row.comentari_docent || '',
                        corregitPer: row.corregit_per || null,
                        dataEntrega: row.data_entrega || row.actualitzat_el
                    };
                });
                return map;
            }
        } catch(e) {
            console.warn('Error llegint tasques_entregades de Supabase', e);
        }
        return null;
    }

    async saveTascaEntregada(alumneId, blocId, tascaId, datos = {}) {
        if (!this.isCloudActive || !this.client || !this.isValidUuid(alumneId)) return false;
        try {
            const now = new Date().toISOString();
            const { error } = await this.client
                .from('tasques_entregades')
                .upsert({
                    alumne_id: alumneId,
                    bloc_id: blocId,
                    tasca_id: tascaId,
                    tipus: datos.tipus || 'aules',
                    estat: datos.estat || 'entregat',
                    nota: typeof datos.nota === 'number' ? datos.nota : null,
                    punts_xp: datos.puntsXp || 0,
                    comentari_docent: datos.comentariDocent || null,
                    corregit_per: datos.corregitPer || null,
                    data_entrega: datos.dataEntrega || now,
                    actualitzat_el: now
                }, { onConflict: 'alumne_id, tasca_id' });
            if (error) console.warn('Error guardant tasca entregada a Supabase:', error);
            return !error;
        } catch(e) {
            console.warn('Error de xarxa guardant tasca entregada', e);
            return false;
        }
    }

    // ----------------------------------------------------------------------
    // 5. INSÍGNIES (Catàleg i Registre històric d'assignacions)
    // ----------------------------------------------------------------------
    async getInsigniesCataleg() {
        if (!this.isCloudActive || !this.client) return null;
        try {
            const { data, error } = await this.client
                .from('insignies_cataleg')
                .select('*')
                .order('ordre', { ascending: true });
            if (!error && Array.isArray(data)) return data;
        } catch(e) {
            console.warn('Error llegint catàleg d\'insígnies de Supabase', e);
        }
        return null;
    }

    async updateInsigniaActiva(insigniaId, activa) {
        if (!this.isCloudActive || !this.client) return false;
        try {
            const { error } = await this.client
                .from('insignies_cataleg')
                .update({ activa: !!activa, actualitzat_el: new Date().toISOString() })
                .eq('id', insigniaId);
            return !error;
        } catch(e) {
            console.warn('Error actualitzant estat d\'insígnia a Supabase', e);
            return false;
        }
    }

    async syncCatalegInsignies(insigniesList = []) {
        if (!this.isCloudActive || !this.client || !Array.isArray(insigniesList) || insigniesList.length === 0) return false;
        try {
            // Respectar l'estat 'activa' preexistent configurat pel professor
            let existingMap = new Map();
            try {
                const { data: existingRows } = await this.client
                    .from('insignies_cataleg')
                    .select('id, activa');
                if (Array.isArray(existingRows)) {
                    existingMap = new Map(existingRows.map(r => [r.id, r.activa]));
                }
            } catch(e) {}

            const rows = insigniesList.map((b, idx) => ({
                id: b.id,
                nom: b.nom,
                categoria: b.categoria,
                bloc_id: b.blocId || null,
                punts_xp: b.punts || 0,
                monedes_bonus: b.monedes || 0,
                imatge: b.imatge || null,
                descripcio: b.descripcio || '',
                descripcio_aules: b.descripcioAules || null,
                ordre: idx + 1,
                activa: existingMap.has(b.id) ? !!existingMap.get(b.id) : (b.activa !== undefined ? !!b.activa : true),
                actualitzat_el: new Date().toISOString()
            }));
            const { error } = await this.client
                .from('insignies_cataleg')
                .upsert(rows, { onConflict: 'id' });
            if (error) console.warn('Error sincronitzant catàleg d\'insígnies:', error);
            return !error;
        } catch(e) {
            console.warn('Error sincronitzant catàleg d\'insígnies', e);
            return false;
        }
    }

    async saveAlumneInsignia(alumneId, insigniaId, meta = {}) {
        if (!this.isCloudActive || !this.client || !this.isValidUuid(alumneId)) return false;
        try {
            const { error } = await this.client
                .from('alumne_insignies')
                .upsert({
                    alumne_id: alumneId,
                    insignia_id: insigniaId,
                    origen: meta.origen || 'manual',
                    punts_xp: meta.puntsXp || 0,
                    atorgada_per: meta.atorgadaPer || null,
                    motiu: meta.motiu || null,
                    notificada: !!meta.notificada,
                    atorgada_el: new Date().toISOString()
                }, { onConflict: 'alumne_id, insignia_id' });
            if (error) console.warn('Error guardant alumne_insignies:', error);
            return !error;
        } catch(e) {
            console.warn('Error guardant alumne_insignies', e);
            return false;
        }
    }

    async deleteAlumneInsignia(alumneId, insigniaId) {
        if (!this.isCloudActive || !this.client || !this.isValidUuid(alumneId)) return false;
        try {
            await this.client
                .from('alumne_insignies')
                .delete()
                .eq('alumne_id', alumneId)
                .eq('insignia_id', insigniaId);
            return true;
        } catch(e) {
            console.warn('Error retirant alumne_insignies', e);
            return false;
        }
    }

    // ----------------------------------------------------------------------
    // 6. MOVIMENTS D'XP I MONEDES (Auditoria i Saldo paral·lel CiberCoins)
    // ----------------------------------------------------------------------
    async registrarMovimentPunts(alumneId, origen, quantitatXp, motiu = '', referenciaId = null, registratPer = null) {
        if (!this.isCloudActive || !this.client || !this.isValidUuid(alumneId) || !quantitatXp) return false;
        try {
            await this.client
                .from('punts_moviments')
                .insert({
                    alumne_id: alumneId,
                    origen: origen,
                    referencia_id: referenciaId,
                    quantitat_xp: quantitatXp,
                    motiu: motiu,
                    registrat_per: registratPer
                });
            return true;
        } catch(e) {
            console.warn('Error registrant moviment d\'XP', e);
            return false;
        }
    }

    async getMonedesMoviments(alumneId = null) {
        if (!this.isCloudActive || !this.client) return null;
        try {
            let query = this.client
                .from('monedes_moviments')
                .select('*')
                .order('creat_el', { ascending: false })
                .limit(200);
            if (alumneId && this.isValidUuid(alumneId)) {
                query = query.eq('alumne_id', alumneId);
            }
            const { data, error } = await query;
            if (!error && Array.isArray(data)) return data;
        } catch(e) {
            console.warn('Error llegint moviments de monedes', e);
        }
        return null;
    }

    async registrarMovimentMonedes(alumneId, quantitat, tipus = 'guany', concepte = '', referenciaId = null, registratPer = null) {
        if (!this.isCloudActive || !this.client || !this.isValidUuid(alumneId) || !quantitat) return false;
        try {
            const { error } = await this.client
                .from('monedes_moviments')
                .insert({
                    alumne_id: alumneId,
                    quantitat: quantitat,
                    tipus: tipus,
                    concepte: concepte,
                    referencia_id: referenciaId,
                    registrat_per: registratPer
                });
            return !error;
        } catch(e) {
            console.warn('Error registrant moviment de monedes', e);
            return false;
        }
    }

    // ----------------------------------------------------------------------
    // 7. BENEFICIS / BOTIGA DE PRIVILEGIS D'AULA
    // ----------------------------------------------------------------------
    async getBeneficisCataleg() {
        if (!this.isCloudActive || !this.client) return null;
        try {
            const { data, error } = await this.client
                .from('beneficis_cataleg')
                .select('*')
                .eq('actiu', true)
                .order('ordre', { ascending: true });
            if (!error && Array.isArray(data)) return data;
        } catch(e) {
            console.warn('Error llegint catàleg de beneficis', e);
        }
        return null;
    }

    async getBeneficisAdquirits(alumneId = null) {
        if (!this.isCloudActive || !this.client) return null;
        try {
            let query = this.client
                .from('beneficis_adquirits')
                .select('*')
                .order('sol_licitat_el', { ascending: false });
            if (alumneId && this.isValidUuid(alumneId)) {
                query = query.eq('alumne_id', alumneId);
            }
            const { data, error } = await query;
            if (!error && Array.isArray(data)) return data;
        } catch(e) {
            console.warn('Error llegint beneficis adquirits', e);
        }
        return null;
    }

    async adquirirBenefici(alumneId, beneficiId, costMonedes, notesAlumne = '') {
        if (!this.isCloudActive || !this.client || !this.isValidUuid(alumneId)) return null;
        try {
            const { data, error } = await this.client
                .from('beneficis_adquirits')
                .insert({
                    alumne_id: alumneId,
                    benefici_id: beneficiId,
                    cost_monedes: costMonedes,
                    estat: 'sol_licitat',
                    notes_alumne: notesAlumne || null
                })
                .select();
            if (!error && data && data[0]) return data[0];
        } catch(e) {
            console.warn('Error registrant benefici adquirit', e);
        }
        return null;
    }

    async actualitzarEstatBenefici(adquisicioId, nouEstat, gestionatPer = null, notesDocent = null) {
        if (!this.isCloudActive || !this.client || !this.isValidUuid(adquisicioId)) return false;
        try {
            const now = new Date().toISOString();
            const updateData = {
                estat: nouEstat,
                gestionat_per: gestionatPer,
                notes_docent: notesDocent,
                actualitzat_el: now
            };
            if (nouEstat === 'consumit') updateData.consumit_el = now;

            const { error } = await this.client
                .from('beneficis_adquirits')
                .update(updateData)
                .eq('id', adquisicioId);
            return !error;
        } catch(e) {
            console.warn('Error actualitzant estat de benefici', e);
            return false;
        }
    }

    // ----------------------------------------------------------------------
    // 8. CONFIGURACIÓ D'AULA I MECANOGRAFIA
    // ----------------------------------------------------------------------
    async getConfiguracioAula() {
        if (!this.isCloudActive || !this.client) return null;
        try {
            const { data, error } = await this.client
                .from('configuracio_aula')
                .select('*');
            if (!error && data) {
                const configMap = {};
                data.forEach(c => {
                    configMap[c.classe_id] = {
                        reptesOberts: Array.isArray(c.reptes_oberts) ? c.reptes_oberts : ['B1_R0', 'B1_FINAL'],
                        mecanografiaOberta: !!c.mecanografia_oberta,
                        mecaMaxLevel: typeof c.meca_max_level === 'number' ? c.meca_max_level : 0,
                        botigaOberta: !!c.botiga_oberta,
                        blocActiuManual: c.bloc_actiu_manual || null
                    };
                });
                return configMap;
            }
        } catch(e) {
            console.warn('Error llegint configuració de Supabase', e);
        }
        return null;
    }

    async saveConfiguracioAula(classeId, reptesOberts, mecanografiaOberta = false, extras = {}) {
        if (!this.isCloudActive || !this.client) return false;
        try {
            const payload = {
                classe_id: classeId,
                reptes_oberts: reptesOberts,
                mecanografia_oberta: !!mecanografiaOberta,
                actualitzat_el: new Date().toISOString()
            };
            if (typeof extras.mecaMaxLevel === 'number') payload.meca_max_level = extras.mecaMaxLevel;
            if (typeof extras.botigaOberta === 'boolean') payload.botiga_oberta = extras.botigaOberta;
            if (extras.blocActiuManual !== undefined) payload.bloc_actiu_manual = extras.blocActiuManual;

            const { error } = await this.client
                .from('configuracio_aula')
                .upsert(payload, { onConflict: 'classe_id' });
            return !error;
        } catch(e) {
            console.warn('Error actualitzant configuració d\'aula a Supabase', e);
            return false;
        }
    }

    async saveMecanografiaRecord(alumneId, llicoId, ppm, precisio, punts) {
        if (!this.isCloudActive || !this.client || !this.isValidUuid(alumneId)) return false;
        try {
            await this.client
                .from('mecanografia_records')
                .insert({
                    alumne_id: alumneId,
                    llico_id: llicoId,
                    ppm: ppm,
                    precisio: precisio,
                    punts: punts
                });
            return true;
        } catch(e) {
            return false;
        }
    }
}

export const supabaseManager = new SupabaseManager();
