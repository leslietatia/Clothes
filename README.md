# Clothes

App de armario inteligente: React Native + Expo Router (pestanas) + TypeScript.

## Requisitos

- Expo SDK 58 (React Native 0.88, React 19.3).
- Node.js 22.13 o superior (o 24.3+).

## Arranque rapido (Android con Expo Go)

```bash
cd clothes
npm install
npx expo install --fix
npx expo start
```

Escanea el QR con **Expo Go** (SDK 58) en Android. Telefono y PC en la misma
red WiFi; si no conecta, usa `npx expo start --tunnel`.

Si Expo Go dice que el proyecto usa un SDK no compatible, tu Expo Go es de otra
version: instala la de SDK 58 desde https://expo.dev/go, o conecta el telefono por
USB con depuracion activada y presiona `a` en la terminal de `npx expo start`.

`npm run doctor` revisa que todo este alineado.

## Activar IA real (Gemini)

1. Crea una clave en https://aistudio.google.com/apikey
2. Abre `.env.local` (raiz del proyecto) y pegala:
   ```
   EXPO_PUBLIC_GEMINI_API_KEY=tu_clave
   ```
3. Recarga la app por completo (Reload en el menu de Expo Go).

Sin clave, la app funciona en **modo local/simulado**. Si Gemini falla, vuelve
sola al modo local. `.env.local` no se sube a Git; `.env.example` sirve de plantilla.

> Las variables `EXPO_PUBLIC_` quedan visibles dentro de la app compilada.
> Para produccion, llama a Gemini desde un backend propio.

## Estructura

```
src/
  app/
    _layout.tsx            Provider global + Stack
    (tabs)/
      _layout.tsx          Barra de pestanas
      index.tsx            Mi Armario (grid 2 columnas + filtros)
      agregar.tsx          Subir Ropa (camara/galeria, analisis IA, edicion)
      outfits.tsx          Outfits IA (ocasion, regenerar, favoritos)
  components/              PrendaCard, OutfitCard, BotonPrimario, ChipFiltro,
                           SelectorOpciones, EstadoVacio, Aviso
  context/ArmarioContext.tsx  Estado global de prendas y outfits
  hooks/useArmario.ts         Permisos, picker, analisis, guardado, filtros, outfits
  services/
    ia.ts                  Fachada: Gemini si hay clave, si no local
    iaGemini.ts            Llamadas REST a Gemini (imagen + inventario)
    iaLocal.ts             Analisis simulado y generador de outfits local
    colorimetria.ts        Reglas de combinacion de colores
  constants/               theme.ts (paleta), config.ts (lee la IA desde .env)
  types/prenda.ts          Tipos y catalogos (categorias, estilos, colores)
  types/env.d.ts           Tipos de las variables EXPO_PUBLIC_
.env.local, .env.example, app.json, package.json, tsconfig.json   (raiz)
```

Expo Router detecta `src/app` automaticamente como carpeta de rutas.

## Notas

- Los datos viven en memoria: se pierden al cerrar la app. Para persistir,
  agrega `@react-native-async-storage/async-storage` y guarda `prendas`/`outfits`
  en `ArmarioContext`.
- `npm run typecheck` verifica tipos con TypeScript.
