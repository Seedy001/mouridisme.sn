import { createBrowserClient } from '@supabase/ssr';

export function createClient() {
    return createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
}

let client: ReturnType<typeof createClient> | null = null;

function getRealClient() {
    if (!client) {
        client = createClient();
    }
    return client;
}

// Proxy lazy : sûr à l'import (ne lève pas d'exception au niveau module),
// s'initialise seulement au premier appel réel (.from(), .auth, .storage…)
const lazyClient = new Proxy({} as ReturnType<typeof createBrowserClient>, {
    get(_, prop: string | symbol) {
        const real = getRealClient();
        const value = Reflect.get(real, prop);
        if (typeof value === 'function') {
            return value.bind(real);
        }
        return value;
    },
});

export function getSupabaseClient() {
    return lazyClient;
}
