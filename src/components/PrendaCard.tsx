import { Ionicons } from '@expo/vector-icons';
import React, { memo } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, sombra, spacing } from '../constants/theme';
import { COLOR_HEX, Prenda } from '../types/prenda';

interface Props {
  prenda: Prenda;
  ancho: number;
  onEliminar?: (prenda: Prenda) => void;
}

function PrendaCardBase({ prenda, ancho, onEliminar }: Props) {
  return (
    <View style={[styles.tarjeta, { width: ancho }]}>
      <View>
        <Image source={{ uri: prenda.uri }} style={[styles.imagen, { height: ancho * 1.25 }]} resizeMode="cover" />
        <View style={styles.badgeCategoria}>
          <Text style={styles.badgeTexto}>{prenda.categoria}</Text>
        </View>
        {onEliminar && (
          <Pressable
            onPress={() => onEliminar(prenda)}
            hitSlop={10}
            accessibilityLabel={`Eliminar ${prenda.tipo}`}
            style={styles.botonEliminar}
          >
            <Ionicons name="trash-outline" size={16} color={colors.texto} />
          </Pressable>
        )}
      </View>
      <View style={styles.info}>
        <Text style={styles.tipo} numberOfLines={1}>
          {prenda.tipo}
        </Text>
        <View style={styles.filaMeta}>
          <View style={[styles.muestra, { backgroundColor: COLOR_HEX[prenda.color] }]} />
          <Text style={styles.meta} numberOfLines={1}>
            {prenda.color}
          </Text>
        </View>
        <View style={styles.chipEstilo}>
          <Text style={styles.chipEstiloTexto}>{prenda.estilo}</Text>
        </View>
      </View>
    </View>
  );
}

export const PrendaCard = memo(PrendaCardBase);

const styles = StyleSheet.create({
  tarjeta: {
    backgroundColor: colors.tarjeta,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borde,
    overflow: 'hidden',
    ...sombra,
  },
  imagen: { width: '100%', backgroundColor: colors.lila },
  badgeCategoria: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    backgroundColor: 'rgba(255,255,255,0.92)',
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
  badgeTexto: { fontSize: 11, fontWeight: '700', color: colors.texto },
  botonEliminar: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: { padding: spacing.md, gap: 6 },
  tipo: { fontSize: 15, fontWeight: '700', color: colors.texto },
  filaMeta: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  muestra: { width: 12, height: 12, borderRadius: 6, borderWidth: 1, borderColor: colors.borde },
  meta: { fontSize: 13, color: colors.textoSecundario, flexShrink: 1 },
  chipEstilo: {
    alignSelf: 'flex-start',
    backgroundColor: colors.lila,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
  chipEstiloTexto: { fontSize: 12, fontWeight: '600', color: colors.primario },
});
