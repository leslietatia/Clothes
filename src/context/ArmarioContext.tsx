import React, { createContext, ReactNode, useCallback, useContext, useMemo, useState } from 'react';
import { Outfit, Prenda } from '../types/prenda';

interface ArmarioContextValue {
  prendas: Prenda[];
  outfits: Outfit[];
  agregarPrenda: (prenda: Prenda) => void;
  eliminarPrenda: (id: string) => void;
  /** Reemplaza las propuestas actuales conservando los outfits favoritos. */
  reemplazarOutfits: (nuevos: Outfit[]) => void;
  toggleFavorito: (id: string) => void;
}

const ArmarioContext = createContext<ArmarioContextValue | undefined>(undefined);

export function ArmarioProvider({ children }: { children: ReactNode }) {
  const [prendas, setPrendas] = useState<Prenda[]>([]);
  const [outfits, setOutfits] = useState<Outfit[]>([]);

  const agregarPrenda = useCallback((prenda: Prenda) => {
    setPrendas((prev) => [prenda, ...prev]);
  }, []);

  const eliminarPrenda = useCallback((id: string) => {
    setPrendas((prev) => prev.filter((p) => p.id !== id));
    // Un outfit que usaba esa prenda ya no es valido.
    setOutfits((prev) => prev.filter((o) => !o.piezas.some((p) => p.id === id)));
  }, []);

  const reemplazarOutfits = useCallback((nuevos: Outfit[]) => {
    setOutfits((prev) => [...nuevos, ...prev.filter((o) => o.favorito)]);
  }, []);

  const toggleFavorito = useCallback((id: string) => {
    setOutfits((prev) => prev.map((o) => (o.id === id ? { ...o, favorito: !o.favorito } : o)));
  }, []);

  const value = useMemo(
    () => ({ prendas, outfits, agregarPrenda, eliminarPrenda, reemplazarOutfits, toggleFavorito }),
    [prendas, outfits, agregarPrenda, eliminarPrenda, reemplazarOutfits, toggleFavorito],
  );

  return <ArmarioContext.Provider value={value}>{children}</ArmarioContext.Provider>;
}

export function useArmarioContext(): ArmarioContextValue {
  const ctx = useContext(ArmarioContext);
  if (!ctx) throw new Error('useArmarioContext debe usarse dentro de <ArmarioProvider>');
  return ctx;
}
