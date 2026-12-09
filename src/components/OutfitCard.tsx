import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, sombra, spacing, typography } from '../constants/theme';
import { Outfit } from '../types/prenda';

interface Props {
  outfit: Outfit;
  indice: number;
  onToggleFavorito: (id: string) => void;
}

export function OutfitCard({ outfit, indice, onToggleFavorito }: Props) {
  return (
    <View style={styles.tarjeta}>
      <View style={styles.encabezado}>
        <View style={{ flex: 1 }}>
          <Text style={typography.subtitulo}>Outfit {indice + 1}</Text>
          <Text style={typography.secundario}>
            {outfit.ocasion}
            {outfit.completo ? '' : ' · incompleto'}
          </Text>
        </View>
        <Pressable
          onPress={() => onToggleFavorito(outfit.id)}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel={outfit.favorito ? 'Quitar de favoritos' : 'Guardar en favoritos'}
          style={[styles.botonFav, outfit.favorito && styles.botonFavActivo]}
        >
          <Ionicons
            name={outfit.favorito ? 'heart' : 'heart-outline'}
            size={22}
            color={outfit.favorito ? colors.blanco : colors.primario}
          />
        </Pressable>
      </View>

      <View style={styles.piezas}>
        {outfit.piezas.map((p) => (
          <View key={p.id} style={styles.pieza}>
            <Image source={{ uri: p.uri }} style={styles.imagen} resizeMode="cover" />
            <Text style={styles.piezaCategoria}>{p.categoria}</Text>
            <Text style={styles.piezaTipo} numberOfLines={1}>
              {p.tipo}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.porQue}>
        <Ionicons name="sparkles" size={16} color={colors.primario} />
        <Text style={[typography.cuerpo, { flex: 1 }]}>{outfit.descripcion}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    backgroundColor: colors.tarjeta,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borde,
    padding: spacing.lg,
    gap: spacing.md,
    ...sombra,
  },
  encabezado: { flexDirection: 'row', alignItems: 'center' },
  botonFav: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.lila,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botonFavActivo: { backgroundColor: colors.primario },
  piezas: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  pieza: { width: '23%', minWidth: 70, flexGrow: 1, maxWidth: '48%' },
  imagen: { width: '100%', aspectRatio: 3 / 4, borderRadius: radius.md, backgroundColor: colors.lila },
  piezaCategoria: { fontSize: 11, fontWeight: '700', color: colors.primario, marginTop: 4 },
  piezaTipo: { fontSize: 12, color: colors.textoSecundario },
  porQue: {
    flexDirection: 'row',
    gap: spacing.sm,
    backgroundColor: colors.fondo,
    borderRadius: radius.md,
    padding: spacing.md,
  },
});
