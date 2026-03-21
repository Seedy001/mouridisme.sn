'use client';

import { useState, useEffect, useCallback, createContext, useContext } from 'react';
import { getSupabaseClient } from '@/lib/supabase/client';
import type { User, AuthState } from '@/types/database';
import type { Session, AuthChangeEvent } from '@supabase/supabase-js';

const supabase = getSupabaseClient();

interface AuthContextType extends AuthState {
    signIn: (email: string, password: string) => Promise<void>;
    signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [state, setState] = useState<AuthState>({
        user: null,
        isLoading: true,
        isAuthenticated: false,
    });

    const updateState = useCallback((session: Session | null) => {
        if (session?.user) {
            setState({
                user: {
                    id: session.user.id,
                    email: session.user.email || '',
                    created_at: session.user.created_at,
                },
                isLoading: false,
                isAuthenticated: true,
            });
        } else {
            setState({
                user: null,
                isLoading: false,
                isAuthenticated: false,
            });
        }
    }, []);

    useEffect(() => {
        // Vérifier la session actuelle
        supabase.auth.getSession().then(({ data: { session } }: { data: { session: Session | null } }) => {
            updateState(session);
        });

        // Écouter les changements d'auth
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event: AuthChangeEvent, session: Session | null) => {
            updateState(session);
        });

        return () => subscription.unsubscribe();
    }, [updateState]);

    const signIn = async (email: string, password: string) => {
        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });
        if (error) throw error;
    };

    const signOut = async () => {
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
    };

    return (
        <AuthContext.Provider value= {{ ...state, signIn, signOut }
}>
    { children }
    </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

// Hook simple pour vérifier l'auth sans le contexte
export function useAuthSimple() {
    const [state, setState] = useState<AuthState>({
        user: null,
        isLoading: true,
        isAuthenticated: false,
    });

    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }: { data: { session: Session | null } }) => {
            if (session?.user) {
                setState({
                    user: {
                        id: session.user.id,
                        email: session.user.email || '',
                        created_at: session.user.created_at,
                    },
                    isLoading: false,
                    isAuthenticated: true,
                });
            } else {
                setState({
                    user: null,
                    isLoading: false,
                    isAuthenticated: false,
                });
            }
        });
    }, []);

    return state;
}
