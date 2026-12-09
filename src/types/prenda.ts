export const CATEGORIAS = ['Superior', 'Inferior', 'Calzado', 'Abrigo', 'Accesorio'] as const;
export type Categoria = (typeof CATEGORIAS)[number];

export const ESTILOS = ['Casual', 'Formal', 'Urbano', 'Deportivo'] as const;
export type Estilo = (typeof ESTILOS)[number];

export const OCASIONES = ['Casual', 'Diario', 'Fresco', 'Elegante'] as const;
export type Ocasion = (typeof OCASIONES)[number];

export const COLORES = [
  'Negro',
  'Blanco',
  'Gris',
  'Beige',
  'Azul marino',
  'Azul',
  'Denim',
  'Marron',
  'Verde',
  'Rojo',
  'Rosa',
  'Amarillo',
  'Morado',
  'Naranja',
] as const;
export type ColorPrenda = (typeof COLORES)[number];

export const COLOR_HEX: Record<ColorPrenda, string> = {
  Negro: '#1A1A1A',
  Blanco: '#FFFFFF',
  Gris: '#9E9E9E',
  Beige: '#D9C7A7',
  'Azul marino': '#1F2A4D',
  Azul: '#3B7DDD',
  Denim: '#5A7BA6',
  Marron: '#7B4B2A',
  Verde: '#3E8E5E',
  Rojo: '#D23B3B',
  Rosa: '#F2A7C3',
  Amarillo: '#F4C542',
  Morado: '#7D4FC9',
  Naranja: '#F08A3C',
};

export interface Prenda {
  id: string;
  uri: string;
  categoria: Categoria;
  color: ColorPrenda;
  tipo: string;
  estilo: Estilo;
  descripcion: string;
  creadaEn: number;
}

/** Datos que produce el analisis (IA o manual) antes de guardar. */
export type AnalisisPrenda = Pick<Prenda, 'categoria' | 'color' | 'tipo' | 'estilo' | 'descripcion'>;

export interface ImagenSeleccionada {
  uri: string;
  base64?: string | null;
  mimeType?: string;
}

export interface OutfitPropuesto {
  piezas: Prenda[];
  descripcion: string;
}

export interface Outfit extends OutfitPropuesto {
  id: string;
  ocasion: Ocasion;
  favorito: boolean;
  completo: boolean;
  creadoEn: number;
}

export type FuenteIA = 'gemini' | 'local';

export const BORRADOR_INICIAL: AnalisisPrenda = {
  categoria: 'Superior',
  color: 'Negro',
  tipo: '',
  estilo: 'Casual',
  descripcion: '',
};
