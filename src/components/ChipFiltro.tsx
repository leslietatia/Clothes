import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../constants/theme';

interface Props {
  etiqueta: string;
  activo: boolean;
  onPress: () => void;
  colorMuestra?: string;
}

export function ChipFiltro({ etiqueta, activo, onPress, colorMuestra }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: activo }}
      hitSlop={6}
      style={[styles.chip, activo && styles.chipActivo]}
    >
      {colorMuestra && <View style={[styles.muestra, { backgroundColor: colorMuestra }]} />}
      <Text style={[styles.texto, activo && styles.textoActivo]}>{etiqueta}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 38,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
    backgroundColor: colors.tarjeta,
    borderWidth: 1,
    borderColor: colors.borde,
  },
  chipActivo: { backgroundColor: colors.lila, borderColor: colors.primario },
  texto: { fontSize: 14, fontWeight: '600', color: colors.textoSecundario },
  textoActivo: { color: colors.primario },
  muestra: { width: 14, height: 14, borderRadius: 7, borderWidth: 1, borderColor: colors.borde },
});
