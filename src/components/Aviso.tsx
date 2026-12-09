import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../constants/theme';

interface Props {
  texto: string;
  tipo?: 'info' | 'aviso';
}

export function Aviso({ texto, tipo = 'info' }: Props) {
  const esAviso = tipo === 'aviso';
  return (
    <View style={[styles.caja, esAviso ? styles.aviso : styles.info]}>
      <Ionicons
        name={esAviso ? 'alert-circle-outline' : 'information-circle-outline'}
        size={18}
        color={esAviso ? colors.avisoTexto : colors.primario}
      />
      <Text style={[styles.texto, { color: esAviso ? colors.avisoTexto : colors.texto }]}>{texto}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  caja: { flexDirection: 'row', gap: spacing.sm, padding: spacing.md, borderRadius: radius.md, alignItems: 'flex-start' },
  info: { backgroundColor: colors.lila },
  aviso: { backgroundColor: colors.aviso },
  texto: { flex: 1, fontSize: 14, lineHeight: 20 },
});
