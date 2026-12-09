/**
 * Logica local/simulada de respaldo. Funciona sin internet ni API key.
 * El analisis de imagen es una estimacion (no "ve" la foto): el usuario
 * puede corregir los datos antes de guardar.
 */
import {
  AnalisisPrenda,
  Categoria,
  CATEGORIAS,
  COLORES,
  ESTILOS,
  ImagenSeleccionada,
  Ocasion,
  OutfitPropuesto,
  Prenda,
} from '../types/prenda';
import { ESTILOS_POR_OCASION, explicarColores, puntuacionColor } from './colorimetria';

const esperar = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

function hash(texto: string): number {
  let h = 0;
  for (let i = 0; i < texto.length; i++) {
    h = (h * 31 + texto.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

const TIPOS: Record<Categoria, string[]> = {
  Superior: ['Camiseta', 'Camisa', 'Blusa', 'Sueter'],
  Inferior: ['Jean', 'Pantalon', 'Falda', 'Short'],
  Calzado: ['Zapatillas', 'Botines', 'Mocasines', 'Sandalias'],
  Abrigo: ['Chaqueta', 'Blazer', 'Abrigo', 'Hoodie'],
  Accesorio: ['Bolso', 'Gorra', 'Cinturon', 'Bufanda'],
};

export async function analizarPrendaLocal(imagen: ImagenSeleccionada): Promise<AnalisisPrenda> {
  await esperar(1200);
  const h = hash(imagen.uri);
  const categoria = CATEGORIAS[h % CATEGORIAS.length];
  const color = COLORES[(h >> 3) % COLORES.length];
  const estilo = ESTILOS[(h >> 6) % ESTILOS.length];
  const tipos = TIPOS[categoria];
  const tipo = tipos[(h >> 9) % tipos.length];
  return {
    categoria,
    color,
    estilo,
    tipo,
    descripcion: `${tipo} ${color.toLowerCase()} de estilo ${estilo.toLowerCase()}.`,
  };
}

/* ---------------- Outfits ---------------- */

export const CATEGORIAS_OBLIGATORIAS: Categoria[] = ['Superior', 'Inferior', 'Calzado'];

export function calcularFaltantes(prendas: Prenda[]): Categoria[] {
  return CATEGORIAS_OBLIGATORIAS.filter((c) => !prendas.some((p) => p.categoria === c));
}

function candidatos(prendas: Prenda[], categoria: Categoria, ocasion: Ocasion): Prenda[] {
  const deCategoria = prendas.filter((p) => p.categoria === categoria);
  const preferidos = deCategoria.filter((p) => ESTILOS_POR_OCASION[ocasion].includes(p.estilo));
  const lista = preferidos.length > 0 ? preferidos : deCategoria;
  return mezclar(lista).slice(0, 8);
}

function mezclar<T>(lista: T[]): T[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function puntuar(piezas: Prenda[], ocasion: Ocasion): number {
  let total = 0;
  for (let i = 0; i < piezas.length; i++) {
    if (ESTILOS_POR_OCASION[ocasion].includes(piezas[i].estilo)) total += 2;
    for (let j = i + 1; j < piezas.length; j++) {
      total += puntuacionColor(piezas[i].color, piezas[j].color);
    }
  }
  return total + Math.random() * 2; // variacion para que "Regenerar" proponga otras opciones
}

function elegirComplemento(base: Prenda[], prendas: Prenda[], ocasion: Ocasion): Prenda | undefined {
  const orden: Categoria[] = ocasion === 'Fresco' ? ['Accesorio'] : ['Abrigo', 'Accesorio'];
  for (const cat of orden) {
    const lista = candidatos(prendas, cat, ocasion);
    if (lista.length === 0) continue;
    return lista
      .map((p) => ({ p, s: base.reduce((acc, b) => acc + puntuacionColor(b.color, p.color), 0) }))
      .sort((a, b) => b.s - a.s)[0].p;
  }
  return undefined;
}

export function describirOutfit(piezas: Prenda[], ocasion: Ocasion): string {
  const colores = explicarColores(piezas.map((p) => p.color));
  const estilos = Array.from(new Set(piezas.map((p) => p.estilo.toLowerCase()))).join(' y ');
  return `${colores} Estilo ${estilos}, ideal para un plan ${ocasion.toLowerCase()}.`;
}

export function generarOutfitsLocal(prendas: Prenda[], ocasion: Ocasion, cantidad = 3): OutfitPropuesto[] {
  const superiores = candidatos(prendas, 'Superior', ocasion);
  const inferiores = candidatos(prendas, 'Inferior', ocasion);
  const calzados = candidatos(prendas, 'Calzado', ocasion);
  if (superiores.length === 0 || inferiores.length === 0) return [];

  const opcionesCalzado: (Prenda | undefined)[] = calzados.length > 0 ? calzados : [undefined];
  const combinaciones: { piezas: Prenda[]; puntaje: number }[] = [];

  for (const s of superiores) {
    for (const i of inferiores) {
      for (const c of opcionesCalzado) {
        const piezas = c ? [s, i, c] : [s, i];
        combinaciones.push({ piezas, puntaje: puntuar(piezas, ocasion) });
      }
    }
  }

  combinaciones.sort((a, b) => b.puntaje - a.puntaje);

  // Evita repetir la misma prenda superior si hay alternativas.
  const elegidas: Prenda[][] = [];
  const superioresUsados = new Set<string>();
  for (const combo of combinaciones) {
    if (elegidas.length >= cantidad) break;
    if (superioresUsados.has(combo.piezas[0].id) && superiores.length > elegidas.length) continue;
    superioresUsados.add(combo.piezas[0].id);
    elegidas.push(combo.piezas);
  }

  return elegidas.map((base) => {
    const complemento = elegirComplemento(base, prendas, ocasion);
    const piezas = complemento ? [...base, complemento] : base;
    return { piezas, descripcion: describirOutfit(piezas, ocasion) };
  });
}
