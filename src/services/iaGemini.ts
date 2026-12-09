/**
 * Conector con la API multimodal de Gemini (REST).
 * Se usa solo si hay GEMINI_API_KEY en constants/config.ts.
 */
import { GEMINI_API_KEY, GEMINI_MODEL } from '../constants/config';
import {
  AnalisisPrenda,
  CATEGORIAS,
  COLORES,
  ESTILOS,
  ImagenSeleccionada,
  Ocasion,
  OutfitPropuesto,
  Prenda,
} from '../types/prenda';

type ParteGemini = { text: string } | { inlineData: { mimeType: string; data: string } };

interface RespuestaGemini {
  candidates?: { content?: { parts?: { text?: string }[] } }[];
}

const quitarTildes = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '');

function elegirDeLista<T extends string>(valor: unknown, opciones: readonly T[], porDefecto: T): T {
  if (typeof valor !== 'string') return porDefecto;
  const limpio = quitarTildes(valor).trim().toLowerCase();
  return opciones.find((o) => o.toLowerCase() === limpio) ?? porDefecto;
}

async function llamarGemini(partes: ParteGemini[]): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': GEMINI_API_KEY },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: partes }],
      generationConfig: { responseMimeType: 'application/json', temperature: 0.5 },
    }),
  });
  if (!res.ok) throw new Error(`Gemini respondio ${res.status}`);
  const data = (await res.json()) as RespuestaGemini;
  const texto = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!texto) throw new Error('Respuesta vacia de Gemini');
  return texto;
}

export async function analizarPrendaGemini(imagen: ImagenSeleccionada): Promise<AnalisisPrenda> {
  if (!imagen.base64) throw new Error('La imagen no tiene base64');
  const prompt = `Analiza la prenda de la foto. Responde SOLO JSON con esta forma:
{"categoria": uno de ${JSON.stringify(CATEGORIAS)},
 "color": el mas cercano de ${JSON.stringify(COLORES)},
 "estilo": uno de ${JSON.stringify(ESTILOS)},
 "tipo": tipo de prenda en espanol sin tildes (ej. Camiseta, Jean, Zapatillas),
 "descripcion": frase corta en espanol sin tildes (max 15 palabras)}`;

  const texto = await llamarGemini([
    { text: prompt },
    { inlineData: { mimeType: imagen.mimeType ?? 'image/jpeg', data: imagen.base64 } },
  ]);
  const raw = JSON.parse(texto) as Record<string, unknown>;
  return {
    categoria: elegirDeLista(raw.categoria, CATEGORIAS, 'Superior'),
    color: elegirDeLista(raw.color, COLORES, 'Negro'),
    estilo: elegirDeLista(raw.estilo, ESTILOS, 'Casual'),
    tipo: typeof raw.tipo === 'string' ? quitarTildes(raw.tipo).slice(0, 30) : 'Prenda',
    descripcion: typeof raw.descripcion === 'string' ? quitarTildes(raw.descripcion).slice(0, 120) : '',
  };
}

export async function generarOutfitsGemini(prendas: Prenda[], ocasion: Ocasion): Promise<OutfitPropuesto[]> {
  const inventario = prendas.map(({ id, categoria, color, estilo, tipo }) => ({ id, categoria, color, estilo, tipo }));
  const prompt = `Eres estilista. Con este inventario de prendas: ${JSON.stringify(inventario)}
propone hasta 3 outfits distintos para la ocasion "${ocasion}".
Cada outfit: 1 Superior, 1 Inferior, 1 Calzado si existe y opcionalmente 1 Abrigo o Accesorio.
Usa SOLO ids del inventario. Responde SOLO JSON:
{"outfits":[{"ids":["id1","id2"],"descripcion":"por que combinan (colorimetria, estilo y ocasion), max 30 palabras, espanol sin tildes"}]}`;

  const texto = await llamarGemini([{ text: prompt }]);
  const raw = JSON.parse(texto) as { outfits?: { ids?: unknown; descripcion?: unknown }[] };
  const porId = new Map(prendas.map((p) => [p.id, p]));

  return (raw.outfits ?? [])
    .map((o) => {
      const ids = Array.isArray(o.ids) ? o.ids.filter((x): x is string => typeof x === 'string') : [];
      const piezas = ids.map((id) => porId.get(id)).filter((p): p is Prenda => p !== undefined);
      return {
        piezas,
        descripcion: typeof o.descripcion === 'string' ? quitarTildes(o.descripcion) : '',
      };
    })
    .filter((o) => o.piezas.some((p) => p.categoria === 'Superior') && o.piezas.some((p) => p.categoria === 'Inferior'));
}
