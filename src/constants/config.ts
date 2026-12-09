/**
 * Configuracion de IA, leida desde variables de entorno de Expo.
 *
 * Las variables se definen en el archivo .env.local de la raiz del proyecto:
 *   EXPO_PUBLIC_GEMINI_API_KEY=tu_clave
 *   EXPO_PUBLIC_GEMINI_MODEL=gemini-2.5-flash   (opcional)
 *
 * - Sin clave, la app usa el modo local/simulado.
 * - Deben leerse con punto (process.env.EXPO_PUBLIC_...), no con corchetes
 *   ni desestructuracion, para que Expo las reemplace al compilar.
 * - Tras cambiar .env.local, recarga la app por completo (Reload en Expo Go).
 *
 * Nota: las variables EXPO_PUBLIC_ quedan visibles dentro de la app compilada.
 * Para produccion, llama a Gemini desde un backend propio.
 */
export const GEMINI_API_KEY: string = process.env.EXPO_PUBLIC_GEMINI_API_KEY ?? '';
export const GEMINI_MODEL: string = process.env.EXPO_PUBLIC_GEMINI_MODEL || 'gemini-2.5-flash';
