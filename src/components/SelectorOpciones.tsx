import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { spacing, typography } from '../constants/theme';
import { ChipFiltro } from './ChipFiltro';

interface Props<T extends string> {
  titulo: string;
  opciones: readonly T[];
  valor: T | null;
  onCambiar: (valor: T) => void;
  colorDe?: (opcion: T) => string;
}

/** Fila horizontal de chips para elegir una opcion (categoria, estilo, color...). */
export function SelectorOpciones<T extends string>({ titulo, opciones, valor, onCambiar, colorDe }: Props<T>) {
  return (
    <View style={styles.bloque}>
      <Text style={typography.etiqueta}>{titulo}</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.fila}
        keyboardShouldPersistTaps="handled"
      >
        {opciones.map((opcion) => (
          <ChipFiltro
            key={opcion}
            etiqueta={opcion}
            activo={valor === opcion}
            onPress={() => onCambiar(opcion)}
            colorMuestra={colorDe?.(opcion)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  bloque: { gap: spacing.sm },
  fila: { gap: spacing.sm, paddingRight: spacing.lg },
});
