import { Ionicons } from '@expo/vector-icons';
import React, { ComponentProps } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../constants/theme';
import { BotonPrimario } from './BotonPrimario';

interface Props {
  icono: ComponentProps<typeof Ionicons>['name'];
  titulo: string;
  mensaje: string;
  accion?: { titulo: string; onPress: () => void };
}

export function EstadoVacio({ icono, titulo, mensaje, accion }: Props) {
  return (
    <View style={styles.contenedor}>
      <View style={styles.circulo}>
        <Ionicons name={icono} size={40} color={colors.primario} />
      </View>
      <Text style={[typography.subtitulo, styles.centrado]}>{titulo}</Text>
      <Text style={[typography.secundario, styles.centrado]}>{mensaje}</Text>
      {accion && <BotonPrimario titulo={accion.titulo} onPress={accion.onPress} style={styles.boton} />}
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.xl,
    backgroundColor: colors.tarjeta,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borde,
    borderStyle: 'dashed',
  },
  circulo: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: colors.lila,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centrado: { textAlign: 'center' },
  boton: { alignSelf: 'stretch', marginTop: spacing.sm },
});
