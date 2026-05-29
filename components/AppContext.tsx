'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Oportunidad, Perfil, OportunidadTipo } from '@/lib/types';
import { getPerfil } from '@/lib/api';

interface AppState {
  oportunidades: Oportunidad[];
  perfil: Perfil | null;
  ubicacion: { lat: number; lng: number } | null;
  filtros: { tipo?: OportunidadTipo; radioKm: number };
  setOportunidades: React.Dispatch<React.SetStateAction<Oportunidad[]>>;
  setPerfil: React.Dispatch<React.SetStateAction<Perfil | null>>;
  setUbicacion: React.Dispatch<React.SetStateAction<{ lat: number; lng: number } | null>>;
  setFiltros: React.Dispatch<React.SetStateAction<{ tipo?: OportunidadTipo; radioKm: number }>>;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [oportunidades, setOportunidades] = useState<Oportunidad[]>([]);
  const [perfil, setPerfil] = useState<Perfil | null>(null);
  const [ubicacion, setUbicacion] = useState<{ lat: number; lng: number } | null>(null);
  const [filtros, setFiltros] = useState<{ tipo?: OportunidadTipo; radioKm: number }>({
    radioKm: 10,
  });

  useEffect(() => {
    getPerfil().then((p) => {
      if (p) setPerfil(p);
    });

    // Default location: Cartagena center
    setUbicacion({ lat: 10.3910, lng: -75.4794 });
  }, []);

  return (
    <AppContext.Provider
      value={{
        oportunidades,
        perfil,
        ubicacion,
        filtros,
        setOportunidades,
        setPerfil,
        setUbicacion,
        setFiltros,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}
