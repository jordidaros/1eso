// Client d'integració amb Supabase (v2.1 — RLS endurit, RPCs segures i columnes netes)
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export class SupabaseManager {
    constructor() {
        this.url = localStorage.getItem('rdr_supabase_url') || 'https://jxscssjkcnvjlilftdom.supabase.co';
        this.anonKey = localStorage.getItem('rdr_supabase_key') || 'sb_publishable_2S0Xwvte5naru5fIFt-Qrg_uvKw7MaW';
        this.authToken = localStorage.getItem('rdr_auth_token') || null;
        this.authRole = localStorage.getItem('rdr_auth_role') || null; // 'teacher' | 'student' | null
        this.client = null;
        this.isCloudActive = false;
        this.init();
    }

    isValidUuid(val) {
        return typeof val === 'string' && UUID_REGEX.test(val);
    }

    setAuthSession(token, role) {
        this.authToken = token || null;
        this.authRole = role || null;
        if (this.authToken && this.authRole) {
            localStorage.setItem('rdr_auth_token', this.authToken);
            localStorage.setItem('rdr_auth_role', this.authRole);
        } else {
            localStorage.removeItem('rdr_auth_token');
            localStorage.removeItem('rdr_auth_role');
        }
    }

    clearAuthSession() {
        this.setAuthSession(null, null);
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
        this.clearAuthSession();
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
                    return { ok: false, error: 'S\'ha connectat a Supabase, però la taula "configuracio_aula" no s\'ha trobat. Executa l\'esquema a l\'SQL Editor de Supabase.' };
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

    // Mapeig normalitzat d'un registre d'alumne (separa escape_estat, convivencia i titol_vip)
    mapAlumneRow(d, isPublicRanking = false) {
        if (!d || typeof d !== 'object') return null;
        const rawEscape = (d.escape_estat && typeof d.escape_estat === 'object') ? { ...d.escape_estat } : {};
        const legacyConv = rawEscape._convivencia;
        const legacyVip = rawEscape._titolVip;
        delete rawEscape._convivencia;
        delete rawEscape._titolVip;

        const rawConv = (d.convivencia && typeof d.convivencia === 'object')
            ? d.convivencia
            : (legacyConv && typeof legacyConv === 'object' ? legacyConv : { avisos: {}, destacadaBloquejada: null });
        const rawVip = d.titol_vip !== undefined && d.titol_vip !== null
            ? d.titol_vip
            : (legacyVip || null);

        return {
            id: d.id,
            nomReal: isPublicRanking ? '' : (d.nom_real || ''),
            nia: isPublicRanking ? '' : (d.nia || d.pin || ''),
            password: isPublicRanking ? '' : (d.password || ''),
            alies: d.alies || '',
            pin: isPublicRanking ? '' : (d.pin || d.password || ''),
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
            escapeEstat: rawEscape,
            convivencia: {
                avisos: (rawConv.avisos && typeof rawConv.avisos === 'object') ? rawConv.avisos : {},
                destacadaBloquejada: rawConv.destacadaBloquejada || null
            },
            titolVip: rawVip,
            ultimAcces: d.ultim_acces || null
        };
    }

    mapProfessorRow(p) {
        if (!p || typeof p !== 'object') return null;
        return {
            id: p.id,
            username: p.username,
            nom: p.nom,
            rol: p.rol || 'professor',
            classes: Array.isArray(p.classes) ? p.classes : [],
            icon: p.icona || '👨‍🏫'
        };
    }

    // ----------------------------------------------------------------------
    // 0. AUTENTICACIÓ SEGURA AL SERVIDOR (RPCs SECURITY DEFINER)
    // ----------------------------------------------------------------------
    async loginProfessor(username, password) {
        if (!this.isCloudActive || !this.client) {
            return { ok: false, error: 'Sense connexió amb el servidor (Supabase).' };
        }
        try {
            const { data, error } = await this.client.rpc('rpc_login_professor', {
                p_username: username,
                p_password: password
            });
            if (error) {
                console.warn('Error RPC login professor:', error);
                if (error.code === 'PGRST202' || error.message?.includes('rpc_login_professor')) {
                    return { ok: false, error: 'Falta executar la migració SQL de seguretat (supabase_security_migration.sql) a Supabase.' };
                }
                return { ok: false, error: 'Error de connexió verificant les credencials.' };
            }
            if (data && data.ok && data.token && data.professor) {
                this.setAuthSession(data.token, 'teacher');
                return { ok: true, professor: this.mapProfessorRow(data.professor) };
            }
            return { ok: false, error: (data && data.error) || 'Usuari o contrasenya incorrectes.' };
        } catch(e) {
            console.warn('Error de xarxa en login professor', e);
            return { ok: false, error: 'Error de xarxa en connectar amb Supabase.' };
        }
    }

    async loginAlumne(nia, password, classeId = null) {
        if (!this.isCloudActive || !this.client) {
            return { ok: false, error: 'Sense connexió amb el servidor (Supabase).' };
        }
        try {
            const { data, error } = await this.client.rpc('rpc_login_alumne', {
                p_nia: nia,
                p_password: password,
                p_classe_id: classeId || null
            });
            if (error) {
                console.warn('Error RPC login alumne:', error);
                if (error.code === 'PGRST202' || error.message?.includes('rpc_login_alumne')) {
                    return { ok: false, error: 'La plataforma està actualitzant la seguretat. Avisa al professor.' };
                }
                return { ok: false, error: 'Error de connexió en iniciar sessió.' };
            }
            if (data && data.ok && data.token && data.alumne) {
                this.setAuthSession(data.token, 'student');
                return { ok: true, alumne: this.mapAlumneRow(data.alumne, false) };
            }
            return { ok: false, error: (data && data.error) || 'NIA o contrasenya incorrectes.' };
        } catch(e) {
            console.warn('Error de xarxa en login alumne', e);
            return { ok: false, error: 'Error de xarxa en connectar amb Supabase.' };
        }
    }

    async validateSession() {
        if (!this.isCloudActive || !this.client || !this.authToken) return { ok: false };
        try {
            const { data, error } = await this.client.rpc('rpc_validate_session', {
                p_token: this.authToken
            });
            if (error || !data || !data.ok) {
                this.clearAuthSession();
                return { ok: false };
            }
            if (data.role === 'teacher' && data.professor) {
                this.setAuthSession(this.authToken, 'teacher');
                return { ok: true, role: 'teacher', professor: this.mapProfessorRow(data.professor) };
            }
            if (data.role === 'student' && data.alumne) {
                this.setAuthSession(this.authToken, 'student');
                return { ok: true, role: 'student', alumne: this.mapAlumneRow(data.alumne, false) };
            }
            this.clearAuthSession();
            return { ok: false };
        } catch(e) {
            console.warn('Error validant sessió amb Supabase', e);
            return { ok: false, networkError: true };
        }
    }

    async logoutSession() {
        const token = this.authToken;
        this.clearAuthSession();
        if (!this.isCloudActive || !this.client || !token) return true;
        try {
            await this.client.rpc('rpc_logout_session', { p_token: token });
        } catch(e) {}
        return true;
    }

    // ----------------------------------------------------------------------
    // 1. PROFESSORS (Només accessibles per docents autenticats; mai retorna contrasenyes)
    // ----------------------------------------------------------------------
    async getProfessors() {
        if (!this.isCloudActive || !this.client || this.authRole !== 'teacher' || !this.authToken) return null;
        try {
            const { data, error } = await this.client.rpc('rpc_admin_get_professors', {
                p_token: this.authToken
            });
            if (!error && Array.isArray(data)) {
                return data.map(p => this.mapProfessorRow(p));
            }
        } catch(e) {
            console.warn('Error llegint professors de Supabase', e);
        }
        return null;
    }

    async saveProfessor(prof, action = 'upsert') {
        if (!this.isCloudActive || !this.client || this.authRole !== 'teacher' || !this.authToken) {
            return { ok: false, error: 'Cal una sessió docent activa.' };
        }
        try {
            const payload = {
                action,
                id: prof.id,
                username: prof.username,
                nom: prof.nom,
                rol: prof.rol || 'professor',
                classes: prof.classes || [],
                icona: prof.icon || prof.icona || '👨‍🏫',
                actiu: prof.actiu !== false,
                current_password: prof.currentPassword || '',
                new_password: prof.newPassword || prof.password || ''
            };
            const { data, error } = await this.client.rpc('rpc_admin_save_professor', {
                p_token: this.authToken,
                p_data: payload
            });
            if (error) {
                console.warn('Error guardant professor a Supabase:', error);
                return { ok: false, error: error.message || 'Error guardant el compte docent.' };
            }
            if (data && data.ok) return { ok: true };
            return { ok: false, error: (data && data.error) || 'No s\'ha pogut guardar el compte docent.' };
        } catch(e) {
            console.warn('Error de xarxa guardant professor', e);
            return { ok: false, error: 'Error de xarxa guardant el compte docent.' };
        }
    }

    // ----------------------------------------------------------------------
    // 2. ALUMNES (Docents: dades completes | Alumnes: rànquing públic + perfil propi)
    // ----------------------------------------------------------------------
    async getAlumnes() {
        if (!this.isCloudActive || !this.client || !this.authToken) return null;
        try {
            if (this.authRole === 'teacher') {
                const { data, error } = await this.client.rpc('rpc_admin_get_alumnes', {
                    p_token: this.authToken
                });
                if (!error && Array.isArray(data)) {
                    return data.map(d => this.mapAlumneRow(d, false));
                }
                return null;
            }
            if (this.authRole === 'student') {
                const [rankRes, selfRes] = await Promise.all([
                    this.client.rpc('rpc_get_ranquing_public', { p_token: this.authToken }),
                    this.client.rpc('rpc_alumne_get_self', { p_token: this.authToken })
                ]);
                if (!rankRes.error && Array.isArray(rankRes.data)) {
                    const selfMapped = (!selfRes.error && selfRes.data) ? this.mapAlumneRow(selfRes.data, false) : null;
                    const list = rankRes.data.map(d => {
                        if (selfMapped && d.id === selfMapped.id) return selfMapped;
                        return this.mapAlumneRow(d, true);
                    });
                    if (selfMapped && !list.some(s => s.id === selfMapped.id)) {
                        list.push(selfMapped);
                    }
                    return list;
                }
                return null;
            }
        } catch(e) {
            console.warn('Error llegint alumnes de Supabase', e);
        }
        return null;
    }

    async saveAlumne(alumne) {
        if (!this.isCloudActive || !this.client || !this.authToken || !alumne) return null;
        try {
            const puntsAules = typeof alumne.punts_aules === 'number'
                ? alumne.punts_aules
                : (typeof alumne.puntsAules === 'number' ? alumne.puntsAules : 0);
            const puntsTotals = alumne.punts || 0;
            const puntsWeb = Math.max(0, puntsTotals - puntsAules);

            const cleanEscape = (alumne.escapeEstat && typeof alumne.escapeEstat === 'object') ? { ...alumne.escapeEstat } : {};
            delete cleanEscape._convivencia;
            delete cleanEscape._titolVip;

            const cleanConv = (alumne.convivencia && typeof alumne.convivencia === 'object')
                ? alumne.convivencia
                : { avisos: {}, destacadaBloquejada: null };
            const cleanVip = alumne.titolVip !== undefined ? alumne.titolVip : null;

            const payload = {
                nom_real: alumne.nomReal || alumne.nom_real || '',
                nia: alumne.nia || alumne.pin || null,
                password: alumne.password || '',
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
                escape_estat: cleanEscape,
                convivencia: cleanConv,
                titol_vip: cleanVip
            };

            if (this.isValidUuid(alumne.id)) {
                payload.id = alumne.id;
            }

            const rpcName = this.authRole === 'teacher' ? 'rpc_admin_save_alumne' : 'rpc_alumne_save_self';
            const { data, error } = await this.client.rpc(rpcName, {
                p_token: this.authToken,
                p_data: payload
            });

            if (error) {
                console.error(`Error pujant alumne a Supabase (${rpcName}):`, error);
                return null;
            }
            if (data && data.id) {
                alumne.id = data.id;
                return data;
            }
        } catch(e) {
            console.warn('Error en xarxa Supabase guardant alumne', e);
        }
        return null;
    }

    async deleteAlumne(id) {
        if (!this.isCloudActive || !this.client || !this.isValidUuid(id) || this.authRole !== 'teacher' || !this.authToken) return false;
        try {
            const { data, error } = await this.client.rpc('rpc_admin_delete_alumne', {
                p_token: this.authToken,
                p_alumne_id: id
            });
            return !error && !!data;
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
        if (!this.isCloudActive || !this.client || this.authRole !== 'teacher' || !this.authToken) return false;
        try {
            const { data, error } = await this.client.rpc('rpc_admin_update_insignia_activa', {
                p_token: this.authToken,
                p_insignia_id: insigniaId,
                p_activa: !!activa
            });
            return !error && !!data;
        } catch(e) {
            console.warn('Error actualitzant estat d\'insígnia a Supabase', e);
            return false;
        }
    }

    async syncCatalegInsignies(insigniesList = []) {
        if (!this.isCloudActive || !this.client || this.authRole !== 'teacher' || !this.authToken || !Array.isArray(insigniesList) || insigniesList.length === 0) return false;
        try {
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
                activa: b.activa !== undefined ? !!b.activa : true
            }));
            const { data, error } = await this.client.rpc('rpc_admin_sync_cataleg_insignies', {
                p_token: this.authToken,
                p_rows: rows
            });
            if (error) console.warn('Error sincronitzant catàleg d\'insígnies:', error);
            return !error && !!data;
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
        if (!this.isCloudActive || !this.client || !this.isValidUuid(alumneId) || this.authRole !== 'teacher' || !this.authToken) return false;
        try {
            const { data, error } = await this.client.rpc('rpc_admin_delete_alumne_insignia', {
                p_token: this.authToken,
                p_alumne_id: alumneId,
                p_insignia_id: insigniaId
            });
            return !error && !!data;
        } catch(e) {
            console.warn('Error retirant alumne_insignies', e);
            return false;
        }
    }

    async getAlumneIdsWithInsignia(insigniaId) {
        if (!this.isCloudActive || !this.client || !insigniaId) return null;
        try {
            const { data, error } = await this.client
                .from('alumne_insignies')
                .select('alumne_id')
                .eq('insignia_id', insigniaId);
            if (!error && Array.isArray(data)) {
                return data.map(r => r.alumne_id);
            }
        } catch (e) {
            console.warn('Error consultant titulars d\'insígnia a Supabase', e);
        }
        return null;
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
                .order('ordre', { ascending: true });
            if (!error && Array.isArray(data)) return data;
        } catch(e) {
            console.warn('Error llegint catàleg de beneficis', e);
        }
        return null;
    }

    async updateBeneficiActiu(beneficiId, actiu) {
        if (!this.isCloudActive || !this.client || this.authRole !== 'teacher' || !this.authToken) return false;
        try {
            const { data, error } = await this.client.rpc('rpc_admin_update_benefici_actiu', {
                p_token: this.authToken,
                p_benefici_id: beneficiId,
                p_actiu: !!actiu
            });
            if (error) {
                console.warn('Error actualitzant benefici actiu a Supabase (revisa rpc_admin_update_benefici_actiu):', error);
                return false;
            }
            return !!data;
        } catch(e) {
            console.warn('Error actualitzant estat de benefici a Supabase', e);
            return false;
        }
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
        if (!this.isCloudActive || !this.client || !this.isValidUuid(adquisicioId) || this.authRole !== 'teacher' || !this.authToken) return false;
        try {
            const { data, error } = await this.client.rpc('rpc_admin_update_benefici', {
                p_token: this.authToken,
                p_adquisicio_id: adquisicioId,
                p_estat: nouEstat,
                p_gestionat_per: gestionatPer,
                p_notes_docent: notesDocent
            });
            return !error && !!data;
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
                    const extra = (c.config_extra && typeof c.config_extra === 'object') ? c.config_extra : {};
                    configMap[c.classe_id] = {
                        reptesOberts: Array.isArray(c.reptes_oberts) ? c.reptes_oberts : ['B1_R0', 'B1_FINAL'],
                        mecanografiaOberta: !!c.mecanografia_oberta,
                        mecaMaxLevel: typeof c.meca_max_level === 'number' ? c.meca_max_level : 0,
                        botigaOberta: !!c.botiga_oberta,
                        blocActiuManual: c.bloc_actiu_manual || null,
                        tasquesPassades: Array.isArray(extra.tasquesPassades) ? extra.tasquesPassades : null,
                        optionalPassades: Array.isArray(extra.optionalPassades) ? extra.optionalPassades : null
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
        if (!this.isCloudActive || !this.client || this.authRole !== 'teacher' || !this.authToken) return false;
        try {
            const { data, error } = await this.client.rpc('rpc_admin_save_configuracio_aula', {
                p_token: this.authToken,
                p_classe_id: classeId,
                p_reptes_oberts: reptesOberts,
                p_mecanografia_oberta: !!mecanografiaOberta,
                p_meca_max_level: typeof extras.mecaMaxLevel === 'number' ? extras.mecaMaxLevel : null,
                p_botiga_oberta: typeof extras.botigaOberta === 'boolean' ? extras.botigaOberta : null,
                p_bloc_actiu_manual: extras.blocActiuManual !== undefined ? extras.blocActiuManual : null
            });
            return !error && !!data;
        } catch(e) {
            console.warn('Error actualitzant configuració d\'aula a Supabase', e);
            return false;
        }
    }

    async saveConfigExtra(classeId, configExtra = {}) {
        if (!this.isCloudActive || !this.client || this.authRole !== 'teacher' || !this.authToken) return false;
        try {
            const { data, error } = await this.client.rpc('rpc_admin_save_config_extra', {
                p_token: this.authToken,
                p_classe_id: classeId,
                p_config_extra: configExtra
            });
            if (error) {
                console.warn('Avís: rpc_admin_save_config_extra encara no disponible a Supabase (es manté localment)', error.message || error);
                return false;
            }
            return !!data;
        } catch(e) {
            console.warn('Error actualitzant config_extra d\'aula a Supabase', e);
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
