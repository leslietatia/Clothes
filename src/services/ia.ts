/**
 * Fachada de IA: intenta Gemini si hay API key y, si falla o no hay clave,
 * usa la logica local. Para cambiar de proveedor solo hay que editar este archivo.
 */
import { GEMINI_API_KEY } from '../constants/config';
import { AnalisisPrenda, FuenteIA, ImagenSeleccionada, Ocasion, OutfitPropuesto, Prenda } from '../types/prenda';
import { analizarPrendaGemini, generarOutfitsGemini } from './iaGemini';
import { analizarPrendaLocal, describirOutfit, generarOutfitsLocal } from './iaLocal';

export const iaRemotaDisponible = GEMINI_API_KEY.trim().length > 0;

export async function analizarPrenda(
  imagen: ImagenSeleccionada,
): Promise<{ analisis: AnalisisPrenda; fuente: FuenteIA }> {
  if (iaRemotaDisponible && imagen.base64) {
    try {
      return { analisis: await analizarPrendaGemini(imagen), fuente: 'gemini' };
    } catch (e) {
      console.warn('[IA] Gemini fallo, usando analisis local:', e);
    }
  }
  return { analisis: await analizarPrendaLocal(imagen), fuente: 'local' };
}

export async function proponerOutfits(
  prendas: Prenda[],
  ocasion: Ocasion,
): Promise<{ propuestas: OutfitPropuesto[]; fuente: FuenteIA }> {
  if (iaRemotaDisponible) {
    try {
      const propuestas = await generarOutfitsGemini(prendas, ocasion);
      if (propuestas.length > 0) {
        return {
          propuestas: propuestas.map((p) => ({
            ...p,
            descripcion: p.descripcion || describirOutfit(p.piezas, ocasion),
          })),
          fuente: 'gemini',
        };
      }
    } catch (e) {
      console.warn('[IA] Gemini fallo, usando outfits locales:', e);
    }
  }
  await new Promise<void>((r) => setTimeout(r, 700));
  return { propuestas: generarOutfitsLocal(prendas, ocasion), fuente: 'local' };
}
