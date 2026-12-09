import { TextStyle, ViewStyle } from 'react-native';

export const colors = {
  fondo: '#FAF8FC',
  tarjeta: '#FFFFFF',
  primario: '#6B4EFF',
  lila: '#EFEAFF',
  texto: '#1A1625',
  textoSecundario: '#7A7289',
  borde: '#EAE4F2',
  peligro: '#E5484D',
  aviso: '#FFF4E5',
  avisoTexto: '#8A5300',
  blanco: '#FFFFFF',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 14,
  lg: 20,
  pill: 999,
} as const;

export const typography: Record<'titulo' | 'subtitulo' | 'cuerpo' | 'secundario' | 'etiqueta', TextStyle> = {
  titulo: { fontSize: 32, fontWeight: '800', color: colors.texto, letterSpacing: -0.8 },
  subtitulo: { fontSize: 18, fontWeight: '700', color: colors.texto },
  cuerpo: { fontSize: 15, color: colors.texto, lineHeight: 21 },
  secundario: { fontSize: 14, color: colors.textoSecundario, lineHeight: 20 },
  etiqueta: { fontSize: 12, fontWeight: '600', color: colors.textoSecundario, letterSpacing: 0.4, textTransform: 'uppercase' },
};

export const sombra: ViewStyle = {
  shadowColor: '#1A1625',
  shadowOpacity: 0.06,
  shadowRadius: 12,
  shadowOffset: { width: 0, height: 4 },
  elevation: 2,
};
