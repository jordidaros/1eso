// Client d'integració amb Supabase amb fallback automàtic a emmagatzematge local
export class SupabaseManager {
    constructor() {
        this.url = localStorage.getItem('rdr_supabase_url') || 'https://jxscssjkcnvjlilftdom.supabase.co';
        this.anonKey = localStorage.getItem('rdr_supabase_key') || '';
        this.client = null;
        this.isCloudActive = false;
        this.init();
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
            const { data, error } = await this.client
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

    // Carregar llista d'alumnes
    async getAlumnes() {
        if (this.isCloudActive && this.client) {
            try {
                const { data, error } = await this.client
                    .from('alumnes')
                    .select('*')
                    .order('punts_totals', { ascending: false });
                if (!error && data) {
                    return data.map(d => ({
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
                        mecaStats: d.meca_stats || { maxLevel: 0, records: {} }
                    }));
                }
            } catch(e) {
                console.warn('Error llegint alumnes de Supabase', e);
            }
        }
        return null; // El state farà servir el fallback local
    }

    // Guardar / Actualitzar alumne
    async saveAlumne(alumne) {
        if (this.isCloudActive && this.client) {
            try {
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
                    punts_totals: alumne.punts || 0,
                    punts_aules: alumne.puntsAules || 0,
                    meca_stats: alumne.mecaStats || { maxLevel: 0, records: {} }
                };
                if (alumne.id && !alumne.id.startsWith('s-')) {
                    payload.id = alumne.id;
                }
                const onConflictField = alumne.nia ? 'nia' : 'classe_id, pin';
                const { data, error } = await this.client
                    .from('alumnes')
                    .upsert(payload, { onConflict: onConflictField })
                    .select();
                if (error) console.error('Error pujant alumne a Supabase:', error);
                else if (data && data[0]) {
                    alumne.id = data[0].id;
                }
            } catch(e) {
                console.warn('Error en xarxa Supabase', e);
            }
        }
    }

    // Eliminar alumne
    async deleteAlumne(id) {
        if (this.isCloudActive && this.client) {
            try {
                await this.client.from('alumnes').delete().eq('id', id);
                return true;
            } catch(e) {
                console.warn('Error esborrant alumne a Supabase', e);
            }
        }
        return false;
    }

    // Guardar progrés d'un repte
    async saveProgresRepte(alumneId, blocId, repteId, punts, completat, respostes) {
        if (this.isCloudActive && this.client) {
            try {
                await this.client
                    .from('progres_reptes')
                    .upsert({
                        alumne_id: alumneId,
                        bloc_id: blocId,
                        repte_id: repteId,
                        punts: punts,
                        completat: completat,
                        respostes: respostes,
                        actualitzat_el: new Date().toISOString()
                    }, { onConflict: 'alumne_id, repte_id' });
            } catch(e) {
                console.warn('Error guardant progrés a Supabase', e);
            }
        }
    }

    // Carregar configuració d'obertura de reptes per classe
    async getConfiguracioAula() {
        if (this.isCloudActive && this.client) {
            try {
                const { data, error } = await this.client
                    .from('configuracio_aula')
                    .select('*');
                if (!error && data) {
                    const configMap = {};
                    data.forEach(c => {
                        configMap[c.classe_id] = {
                            reptesOberts: c.reptes_oberts || [],
                            mecanografiaOberta: c.mecanografia_oberta
                        };
                    });
                    return configMap;
                }
            } catch(e) {
                console.warn('Error llegint configuració de Supabase', e);
            }
        }
        return null;
    }

    // Actualitzar configuració d'una classe (obrir/tancar reptes)
    async saveConfiguracioAula(classeId, reptesOberts, mecanografiaOberta = true) {
        if (this.isCloudActive && this.client) {
            try {
                await this.client
                    .from('configuracio_aula')
                    .upsert({
                        classe_id: classeId,
                        reptes_oberts: reptesOberts,
                        mecanografia_oberta: mecanografiaOberta,
                        actualitzat_el: new Date().toISOString()
                    });
            } catch(e) {
                console.warn('Error actualitzant configuració d\'aula a Supabase', e);
            }
        }
    }

    // Guardar rècord de mecanografia
    async saveMecanografiaRecord(alumneId, llicoId, ppm, precisio, punts) {
        if (this.isCloudActive && this.client) {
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
            } catch(e) {}
        }
    }
}

export const supabaseManager = new SupabaseManager();
