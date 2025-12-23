import { useState, type ReactNode, useMemo, useCallback } from "react";
import * as THREE from 'three';
import { createContext, useContext } from 'react';

interface HomeProviderContextValue {
    pointer: THREE.Vector2;
    setPointer: (pointer: THREE.Vector2) => void;
}

const HomeProviderContext = createContext<HomeProviderContextValue | undefined>(undefined);

export function HomeProvider({ children }: { children: ReactNode }) {
    const [pointer, setPointerState] = useState<THREE.Vector2>(
        () => new THREE.Vector2(0, 0) // ✅ Inicialización lazy
    );

    // ✅ Callback memorizado que clona el vector
    const setPointer = useCallback((newPointer: THREE.Vector2) => {
        setPointerState(prev => {
            // Solo actualiza si realmente cambió
            if (prev.x !== newPointer.x || prev.y !== newPointer.y) {
                return newPointer.clone(); // ✅ CRÍTICO: clonar
            }
            return prev;
        });
    }, []);

    // ✅ Memoriza el valor del contexto
    const value = useMemo(() => ({ 
        pointer, 
        setPointer 
    }), [pointer, setPointer]);

    return (
        <HomeProviderContext.Provider value={value}>
            {children}
        </HomeProviderContext.Provider>
    );
}

export function useHomeProvider() {
    const context = useContext(HomeProviderContext);
    if (!context) {
        throw new Error('useHomeProvider debe usarse dentro de HomeProvider');
    }
    return context;
}