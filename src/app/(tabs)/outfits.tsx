import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Aviso } from '../../components/Aviso';
import { BotonPrimario } from '../../components/BotonPrimario';
import { ChipFiltro } from '../../components/ChipFiltro';
import { EstadoVacio } from '../../components/EstadoVacio';
import { OutfitCard } from '../../components/OutfitCard';
import { colors, spacing, typography } from '../../constants/theme';
import { useArmario } from '../../hooks/useArmario';
import { Ocasion, OCASIONES } from '../../types/prenda';

type Vista = 'propuestas' | 'favoritos';

export default function OutfitsScreen() {
  const router = useRouter();
  const { prendas, outfits, favoritos, faltantes, generando, fuenteOutfits, generarOutfits, toggleFavorito } =
    useArmario();
  const [ocasion, setOcasion] = useState<Ocasion>('Diario');
  const [vista, setVista] = useState<Vista>('propuestas');

  const propuestas = outfits.filter((o) => !o.favorito && o.ocasion === ocasion);
  const lista = vista === 'favoritos' ? favoritos : propuestas;
  const puedeGenerar = prendas.some((p) => p.categoria === 'Superior') && prendas.some((p) => p.categoria === 'Inferior');

  return (
    <SafeAreaView style={styles.pantalla} edges={['top']}>
      <ScrollView contentContainerStyle={styles.contenido}>
        <View>
          <Text style={typography.etiqueta}>Estilista personal</Text>
          <Text style={typography.titulo}>Outfits IA</Text>
        </View>

        {prendas.length === 0 ? (
          <EstadoVacio
            icono="sparkles-outline"
            titulo="Aun no hay prendas"
            mensaje="Sube algunas prendas y la IA creara combinaciones para ti."
            accion={{ titulo: 'Subir ropa', onPress: () => router.navigate('/agregar') }}
          />
        ) : (
          <>
            <View style={{ gap: spacing.sm }}>
              <Text style={typography.etiqueta}>Ocasion</Text>
              <View style={styles.filaChips}>
                {OCASIONES.map((o) => (
                  <ChipFiltro key={o} etiqueta={o} activo={ocasion === o} onPress={() => setOcasion(o)} />
                ))}
              </View>
            </View>

            {faltantes.length > 0 && (
              <Aviso
                tipo="aviso"
                texto={`Faltan prendas para un conjunto completo: ${faltantes.join(', ')}. ${
                  puedeGenerar
                    ? 'Igual puedo proponerte combinaciones parciales.'
                    : 'Necesitas al menos una prenda Superior y una Inferior.'
                }`}
              />
            )}

            <BotonPrimario
              titulo={propuestas.length > 0 ? 'Regenerar combinaciones' : `Generar outfits ${ocasion}`}
              icono={propuestas.length > 0 ? 'refresh' : 'sparkles'}
              onPress={() => {
                setVista('propuestas');
                generarOutfits(ocasion);
              }}
              cargando={generando}
              deshabilitado={!puedeGenerar}
            />

            <View style={styles.filaChips}>
              <ChipFiltro
                etiqueta="Propuestas"
                activo={vista === 'propuestas'}
                onPress={() => setVista('propuestas')}
              />
              <ChipFiltro
                etiqueta={`Favoritos (${favoritos.length})`}
                activo={vista === 'favoritos'}
                onPress={() => setVista('favoritos')}
              />
            </View>

            {vista === 'propuestas' && fuenteOutfits === 'local' && propuestas.length > 0 && (
              <Aviso texto="Combinaciones creadas con reglas locales de colorimetria y estilo." />
            )}

            {lista.length === 0 ? (
              <Text style={[typography.secundario, styles.vacio]}>
                {vista === 'favoritos'
                  ? 'Toca el corazon de un outfit para guardarlo aqui.'
                  : generando
                    ? 'Creando combinaciones...'
                    : `Toca "Generar" para ver outfits de ocasion ${ocasion.toLowerCase()}.`}
              </Text>
            ) : (
              lista.map((outfit, i) => (
                <OutfitCard key={outfit.id} outfit={outfit} indice={i} onToggleFavorito={toggleFavorito} />
              ))
            )}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colors.fondo },
  contenido: { padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.xxl },
  filaChips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  vacio: { textAlign: 'center', paddingVertical: spacing.xl },
});
