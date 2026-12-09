import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChipFiltro } from '../../components/ChipFiltro';
import { EstadoVacio } from '../../components/EstadoVacio';
import { PrendaCard } from '../../components/PrendaCard';
import { colors, radius, spacing, typography } from '../../constants/theme';
import { useArmario } from '../../hooks/useArmario';
import { CATEGORIAS, ESTILOS } from '../../types/prenda';

export default function MiArmarioScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const {
    prendas,
    prendasFiltradas,
    filtroCategoria,
    setFiltroCategoria,
    filtroEstilo,
    setFiltroEstilo,
    limpiarFiltros,
    confirmarEliminar,
  } = useArmario();

  const anchoTarjeta = (width - spacing.lg * 2 - spacing.md) / 2;
  const armarioVacio = prendas.length === 0;

  const encabezado = (
    <View style={styles.encabezado}>
      <View style={styles.filaTitulo}>
        <View>
          <Text style={typography.etiqueta}>Tu armario</Text>
          <Text style={typography.titulo}>Clothes</Text>
        </View>
        <View style={styles.contador}>
          <Text style={styles.contadorNumero}>{prendas.length}</Text>
          <Text style={styles.contadorTexto}>{prendas.length === 1 ? 'prenda' : 'prendas'}</Text>
        </View>
      </View>

      {!armarioVacio && (
        <View style={styles.filtros}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filaChips}>
            <ChipFiltro etiqueta="Todas" activo={filtroCategoria === null} onPress={() => setFiltroCategoria(null)} />
            {CATEGORIAS.map((c) => (
              <ChipFiltro
                key={c}
                etiqueta={c}
                activo={filtroCategoria === c}
                onPress={() => setFiltroCategoria(filtroCategoria === c ? null : c)}
              />
            ))}
          </ScrollView>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filaChips}>
            <ChipFiltro etiqueta="Todo estilo" activo={filtroEstilo === null} onPress={() => setFiltroEstilo(null)} />
            {ESTILOS.map((e) => (
              <ChipFiltro
                key={e}
                etiqueta={e}
                activo={filtroEstilo === e}
                onPress={() => setFiltroEstilo(filtroEstilo === e ? null : e)}
              />
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );

  const vacio = armarioVacio ? (
    <EstadoVacio
      icono="shirt-outline"
      titulo="Tu armario esta vacio"
      mensaje="Sube fotos de tu ropa y la IA las organizara por categoria, color y estilo."
      accion={{ titulo: 'Subir mi primera prenda', onPress: () => router.navigate('/agregar') }}
    />
  ) : (
    <EstadoVacio
      icono="filter-outline"
      titulo="Sin resultados"
      mensaje="No hay prendas con estos filtros."
      accion={{ titulo: 'Limpiar filtros', onPress: limpiarFiltros }}
    />
  );

  return (
    <SafeAreaView style={styles.pantalla} edges={['top']}>
      <FlatList
        data={prendasFiltradas}
        keyExtractor={(p) => p.id}
        numColumns={2}
        columnWrapperStyle={styles.columna}
        contentContainerStyle={styles.lista}
        ListHeaderComponent={encabezado}
        ListEmptyComponent={vacio}
        renderItem={({ item }) => <PrendaCard prenda={item} ancho={anchoTarjeta} onEliminar={confirmarEliminar} />}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colors.fondo },
  lista: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xxl, gap: spacing.md },
  columna: { gap: spacing.md },
  encabezado: { paddingTop: spacing.lg, gap: spacing.lg, marginBottom: spacing.sm },
  filaTitulo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  contador: {
    backgroundColor: colors.lila,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  contadorNumero: { fontSize: 22, fontWeight: '800', color: colors.primario },
  contadorTexto: { fontSize: 12, fontWeight: '600', color: colors.primario },
  filtros: { gap: spacing.sm, marginHorizontal: -spacing.lg },
  filaChips: { gap: spacing.sm, paddingHorizontal: spacing.lg },
});
