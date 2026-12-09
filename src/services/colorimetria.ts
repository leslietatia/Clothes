import { ColorPrenda, Estilo, Ocasion } from '../types/prenda';

export const NEUTROS: ReadonlySet<ColorPrenda> = new Set<ColorPrenda>([
  'Negro',
  'Blanco',
  'Gris',
  'Beige',
  'Azul marino',
  'Denim',
]);

/** Pares de color que combinan bien (complementarios o analogos suaves). */
const PARES_ARMONICOS: ReadonlyArray<[ColorPrenda, ColorPrenda]> = [
  ['Azul', 'Naranja'],
  ['Azul', 'Marron'],
  ['Verde', 'Marron'],
  ['Verde', 'Rosa'],
  ['Morado', 'Amarillo'],
  ['Rojo', 'Azul marino'],
  ['Rosa', 'Azul'],
  ['Marron', 'Naranja'],
  ['Amarillo', 'Azul'],
];

export const esNeutro = (c: ColorPrenda): boolean => NEUTROS.has(c);

export function puntuacionColor(a: ColorPrenda, b: ColorPrenda): number {
  if (a === b) return esNeutro(a) ? 2 : 1; // monocromo
  if (esNeutro(a) && esNeutro(b)) return 3;
  if (esNeutro(a) || esNeutro(b)) return 3;
  const armonico = PARES_ARMONICOS.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
  return armonico ? 2 : -1;
}

export const ESTILOS_POR_OCASION: Record<Ocasion, Estilo[]> = {
  Casual: ['Casual', 'Urbano'],
  Diario: ['Casual', 'Urbano', 'Deportivo'],
  Fresco: ['Casual', 'Deportivo'],
  Elegante: ['Formal'],
};

export function explicarColores(colores: ColorPrenda[]): string {
  const unicos = Array.from(new Set(colores));
  if (unicos.length === 1) {
    return `Look monocromatico en ${unicos[0].toLowerCase()}, limpio y estilizado.`;
  }
  const neutros = unicos.filter(esNeutro);
  const vivos = unicos.filter((c) => !esNeutro(c));
  if (vivos.length === 0) {
    return `Base neutra (${unicos.join(', ').toLowerCase()}) que combina sin esfuerzo.`;
  }
  if (neutros.length > 0 && vivos.length === 1) {
    return `El ${neutros[0].toLowerCase()} equilibra el toque de ${vivos[0].toLowerCase()}.`;
  }
  return `Contraste de color entre ${vivos.join(' y ').toLowerCase()} con una base que lo suaviza.`;
}
