import { Ionicons } from '@expo/vector-icons';
import React, { ComponentProps } from 'react';
import { ActivityIndicator, Pressable, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { colors, radius, spacing } from '../constants/theme';

type NombreIcono = ComponentProps<typeof Ionicons>['name'];

interface Props {
  titulo: string;
  onPress: () => void;
  variante?: 'primario' | 'secundario' | 'contorno';
  icono?: NombreIcono;
  cargando?: boolean;
  deshabilitado?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function BotonPrimario({
  titulo,
  onPress,
  variante = 'primario',
  icono,
  cargando = false,
  deshabilitado = false,
  style,
}: Props) {
  const inactivo = deshabilitado || cargando;
  const colorTexto = variante === 'primario' ? colors.blanco : colors.primario;

  return (
    <Pressable
      onPress={onPress}
      disabled={inactivo}
      accessibilityRole="button"
      accessibilityState={{ disabled: inactivo, busy: cargando }}
      android_ripple={{ color: variante === 'primario' ? '#5A3FE0' : '#E2DAFF' }}
      style={({ pressed }) => [
        styles.base,
        styles[variante],
        pressed && styles.presionado,
        inactivo && styles.inactivo,
        style,
      ]}
    >
      <View style={styles.contenido}>
        {cargando ? (
          <ActivityIndicator color={colorTexto} />
        ) : (
          icono && <Ionicons name={icono} size={20} color={colorTexto} />
        )}
        <Text style={[styles.texto, { color: colorTexto }]}>{titulo}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 52,
    borderRadius: radius.md,
    paddingHorizontal: spacing.xl,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  primario: { backgroundColor: colors.primario },
  secundario: { backgroundColor: colors.lila },
  contorno: { backgroundColor: colors.tarjeta, borderWidth: 1.5, borderColor: colors.borde },
  presionado: { opacity: 0.9, transform: [{ scale: 0.99 }] },
  inactivo: { opacity: 0.5 },
  contenido: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm },
  texto: { fontSize: 16, fontWeight: '700' },
});
