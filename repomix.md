This file is a merged representation of the entire codebase, combined into a single document by Repomix.

# File Summary

## Purpose
This file contains a packed representation of the entire repository's contents.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.

## File Format
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  a. A header with the file path (## File: path/to/file)
  b. The full contents of the file in a code block

## Usage Guidelines
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.

## Notes
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)

# Directory Structure
````
src/
  app/
    (tabs)/
      _layout.tsx
      agregar.tsx
      index.tsx
      outfits.tsx
    _layout.tsx
  components/
    Aviso.tsx
    BotonPrimario.tsx
    ChipFiltro.tsx
    EstadoVacio.tsx
    OutfitCard.tsx
    PrendaCard.tsx
    SelectorOpciones.tsx
  constants/
    config.ts
    theme.ts
  context/
    ArmarioContext.tsx
  hooks/
    useArmario.ts
  services/
    colorimetria.ts
    ia.ts
    iaGemini.ts
    iaLocal.ts
  types/
    env.d.ts
    prenda.ts
.gitignore
app.json
package.json
README.md
tsconfig.json
````

# Files

## File: src/app/(tabs)/_layout.tsx
````typescript
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { colors } from '../../constants/theme';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primario,
        tabBarInactiveTintColor: colors.textoSecundario,
        tabBarStyle: { backgroundColor: colors.tarjeta, borderTopColor: colors.borde },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
        sceneStyle: { backgroundColor: colors.fondo },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Mi Armario',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? 'shirt' : 'shirt-outline'} size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="agregar"
        options={{
          title: 'Subir Ropa',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? 'camera' : 'camera-outline'} size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="outfits"
        options={{
          title: 'Outfits IA',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? 'sparkles' : 'sparkles-outline'} size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
````

## File: src/app/(tabs)/agregar.tsx
````typescript
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Aviso } from '../../components/Aviso';
import { BotonPrimario } from '../../components/BotonPrimario';
import { SelectorOpciones } from '../../components/SelectorOpciones';
import { colors, radius, sombra, spacing, typography } from '../../constants/theme';
import { useArmario } from '../../hooks/useArmario';
import { CATEGORIAS, COLOR_HEX, ColorPrenda, COLORES, ESTILOS } from '../../types/prenda';

export default function SubirRopaScreen() {
  const router = useRouter();
  const {
    imagen,
    borrador,
    fuenteAnalisis,
    analizando,
    iaRemotaDisponible,
    seleccionarImagen,
    analizar,
    actualizarBorrador,
    descartarImagen,
    guardarPrenda,
  } = useArmario();

  const onGuardar = () => {
    const prenda = guardarPrenda();
    if (!prenda) return;
    Alert.alert('Prenda guardada', `${prenda.tipo} ya esta en tu armario.`, [
      { text: 'Subir otra', style: 'cancel' },
      { text: 'Ver armario', onPress: () => router.navigate('/') },
    ]);
  };

  return (
    <SafeAreaView style={styles.pantalla} edges={['top']}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.contenido} keyboardShouldPersistTaps="handled">
          <View>
            <Text style={typography.etiqueta}>Nueva prenda</Text>
            <Text style={typography.titulo}>Subir Ropa</Text>
          </View>

          {!imagen ? (
            <View style={styles.zonaCarga}>
              <View style={styles.circulo}>
                <Ionicons name="shirt-outline" size={44} color={colors.primario} />
              </View>
              <Text style={[typography.subtitulo, { textAlign: 'center' }]}>Fotografia tu prenda</Text>
              <Text style={[typography.secundario, { textAlign: 'center' }]}>
                Usa buena luz y un fondo liso para que la IA la reconozca mejor.
              </Text>
              <BotonPrimario
                titulo="Tomar foto"
                icono="camera"
                onPress={() => seleccionarImagen('camara')}
                style={styles.botonAncho}
              />
              <BotonPrimario
                titulo="Elegir de la galeria"
                icono="images-outline"
                variante="secundario"
                onPress={() => seleccionarImagen('galeria')}
                style={styles.botonAncho}
              />
            </View>
          ) : (
            <>
              <View style={styles.previa}>
                <Image source={{ uri: imagen.uri }} style={styles.imagen} resizeMode="cover" />
                {analizando && (
                  <View style={styles.capaCarga}>
                    <ActivityIndicator size="large" color={colors.blanco} />
                    <Text style={styles.textoCarga}>Analizando con IA...</Text>
                  </View>
                )}
              </View>

              <View style={styles.filaBotones}>
                <BotonPrimario
                  titulo="Cambiar"
                  icono="refresh"
                  variante="contorno"
                  onPress={descartarImagen}
                  deshabilitado={analizando}
                  style={{ flex: 1 }}
                />
                <BotonPrimario
                  titulo={fuenteAnalisis ? 'Re-analizar' : 'Analizar con IA'}
                  icono="sparkles"
                  variante="secundario"
                  onPress={analizar}
                  cargando={analizando}
                  style={{ flex: 1.4 }}
                />
              </View>

              {fuenteAnalisis === 'gemini' && <Aviso texto="Datos detectados con Gemini. Puedes ajustarlos." />}
              {fuenteAnalisis === 'local' && (
                <Aviso
                  tipo="aviso"
                  texto={
                    iaRemotaDisponible
                      ? 'No se pudo conectar con Gemini; se uso una estimacion local. Revisa los datos.'
                      : 'Modo simulado (sin API de IA): los datos son una estimacion. Revisalos antes de guardar.'
                  }
                />
              )}

              <View style={styles.formulario}>
                <SelectorOpciones
                  titulo="Categoria"
                  opciones={CATEGORIAS}
                  valor={borrador.categoria}
                  onCambiar={(categoria) => actualizarBorrador({ categoria })}
                />
                <SelectorOpciones
                  titulo="Estilo"
                  opciones={ESTILOS}
                  valor={borrador.estilo}
                  onCambiar={(estilo) => actualizarBorrador({ estilo })}
                />
                <SelectorOpciones
                  titulo="Color"
                  opciones={COLORES}
                  valor={borrador.color}
                  onCambiar={(color) => actualizarBorrador({ color })}
                  colorDe={(c: ColorPrenda) => COLOR_HEX[c]}
                />
                <View style={{ gap: spacing.sm }}>
                  <Text style={typography.etiqueta}>Tipo de prenda</Text>
                  <TextInput
                    value={borrador.tipo}
                    onChangeText={(tipo) => actualizarBorrador({ tipo })}
                    placeholder="Ej. Camiseta, Jean, Zapatillas"
                    placeholderTextColor={colors.textoSecundario}
                    style={styles.input}
                  />
                </View>
                <View style={{ gap: spacing.sm }}>
                  <Text style={typography.etiqueta}>Descripcion (opcional)</Text>
                  <TextInput
                    value={borrador.descripcion}
                    onChangeText={(descripcion) => actualizarBorrador({ descripcion })}
                    placeholder="Ej. Camiseta basica de algodon"
                    placeholderTextColor={colors.textoSecundario}
                    style={[styles.input, styles.inputMultilinea]}
                    multiline
                  />
                </View>
              </View>

              <BotonPrimario
                titulo="Guardar en mi armario"
                icono="checkmark-circle"
                onPress={onGuardar}
                deshabilitado={analizando}
              />
            </>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colors.fondo },
  contenido: { padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.xxl },
  zonaCarga: {
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.xl,
    backgroundColor: colors.tarjeta,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borde,
    ...sombra,
  },
  circulo: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.lila,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  botonAncho: { alignSelf: 'stretch' },
  previa: { borderRadius: radius.lg, overflow: 'hidden', backgroundColor: colors.lila, ...sombra },
  imagen: { width: '100%', aspectRatio: 3 / 4 },
  capaCarga: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(26,22,37,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
  },
  textoCarga: { color: colors.blanco, fontSize: 16, fontWeight: '700' },
  filaBotones: { flexDirection: 'row', gap: spacing.md },
  formulario: {
    gap: spacing.lg,
    backgroundColor: colors.tarjeta,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borde,
    padding: spacing.lg,
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: colors.borde,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    fontSize: 15,
    color: colors.texto,
    backgroundColor: colors.fondo,
  },
  inputMultilinea: { minHeight: 80, paddingTop: spacing.md, textAlignVertical: 'top' },
});
````

## File: src/app/(tabs)/index.tsx
````typescript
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
````

## File: src/app/(tabs)/outfits.tsx
````typescript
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
````

## File: src/app/_layout.tsx
````typescript
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { colors } from '../constants/theme';
import { ArmarioProvider } from '../context/ArmarioContext';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ArmarioProvider>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.fondo } }}>
          <Stack.Screen name="(tabs)" />
        </Stack>
      </ArmarioProvider>
    </SafeAreaProvider>
  );
}
````

## File: src/components/Aviso.tsx
````typescript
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
````

## File: src/components/BotonPrimario.tsx
````typescript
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
````

## File: src/components/ChipFiltro.tsx
````typescript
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
````

## File: src/components/EstadoVacio.tsx
````typescript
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
````

## File: src/components/OutfitCard.tsx
````typescript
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
````

## File: src/components/PrendaCard.tsx
````typescript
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
````

## File: src/components/SelectorOpciones.tsx
````typescript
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
````

## File: src/constants/config.ts
````typescript
/**
 * Configuracion de IA, leida desde variables de entorno de Expo.
 *
 * Las variables se definen en el archivo .env.local de la raiz del proyecto:
 *   EXPO_PUBLIC_GEMINI_API_KEY=tu_clave
 *   EXPO_PUBLIC_GEMINI_MODEL=gemini-2.5-flash   (opcional)
 *
 * - Sin clave, la app usa el modo local/simulado.
 * - Deben leerse con punto (process.env.EXPO_PUBLIC_...), no con corchetes
 *   ni desestructuracion, para que Expo las reemplace al compilar.
 * - Tras cambiar .env.local, recarga la app por completo (Reload en Expo Go).
 *
 * Nota: las variables EXPO_PUBLIC_ quedan visibles dentro de la app compilada.
 * Para produccion, llama a Gemini desde un backend propio.
 */
export const GEMINI_API_KEY: string = process.env.EXPO_PUBLIC_GEMINI_API_KEY ?? '';
export const GEMINI_MODEL: string = process.env.EXPO_PUBLIC_GEMINI_MODEL || 'gemini-2.5-flash';
````

## File: src/constants/theme.ts
````typescript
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
````

## File: src/context/ArmarioContext.tsx
````typescript
import React, { createContext, ReactNode, useCallback, useContext, useMemo, useState } from 'react';
import { Outfit, Prenda } from '../types/prenda';

interface ArmarioContextValue {
  prendas: Prenda[];
  outfits: Outfit[];
  agregarPrenda: (prenda: Prenda) => void;
  eliminarPrenda: (id: string) => void;
  /** Reemplaza las propuestas actuales conservando los outfits favoritos. */
  reemplazarOutfits: (nuevos: Outfit[]) => void;
  toggleFavorito: (id: string) => void;
}

const ArmarioContext = createContext<ArmarioContextValue | undefined>(undefined);

export function ArmarioProvider({ children }: { children: ReactNode }) {
  const [prendas, setPrendas] = useState<Prenda[]>([]);
  const [outfits, setOutfits] = useState<Outfit[]>([]);

  const agregarPrenda = useCallback((prenda: Prenda) => {
    setPrendas((prev) => [prenda, ...prev]);
  }, []);

  const eliminarPrenda = useCallback((id: string) => {
    setPrendas((prev) => prev.filter((p) => p.id !== id));
    // Un outfit que usaba esa prenda ya no es valido.
    setOutfits((prev) => prev.filter((o) => !o.piezas.some((p) => p.id === id)));
  }, []);

  const reemplazarOutfits = useCallback((nuevos: Outfit[]) => {
    setOutfits((prev) => [...nuevos, ...prev.filter((o) => o.favorito)]);
  }, []);

  const toggleFavorito = useCallback((id: string) => {
    setOutfits((prev) => prev.map((o) => (o.id === id ? { ...o, favorito: !o.favorito } : o)));
  }, []);

  const value = useMemo(
    () => ({ prendas, outfits, agregarPrenda, eliminarPrenda, reemplazarOutfits, toggleFavorito }),
    [prendas, outfits, agregarPrenda, eliminarPrenda, reemplazarOutfits, toggleFavorito],
  );

  return <ArmarioContext.Provider value={value}>{children}</ArmarioContext.Provider>;
}

export function useArmarioContext(): ArmarioContextValue {
  const ctx = useContext(ArmarioContext);
  if (!ctx) throw new Error('useArmarioContext debe usarse dentro de <ArmarioProvider>');
  return ctx;
}
````

## File: src/hooks/useArmario.ts
````typescript
import * as ImagePicker from 'expo-image-picker';
import { useCallback, useMemo, useState } from 'react';
import { Alert, Linking } from 'react-native';
import { useArmarioContext } from '../context/ArmarioContext';
import { analizarPrenda, iaRemotaDisponible, proponerOutfits } from '../services/ia';
import { calcularFaltantes } from '../services/iaLocal';
import {
  AnalisisPrenda,
  BORRADOR_INICIAL,
  Categoria,
  Estilo,
  FuenteIA,
  ImagenSeleccionada,
  Ocasion,
  Outfit,
  Prenda,
} from '../types/prenda';

export type OrigenImagen = 'camara' | 'galeria';

const nuevoId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const OPCIONES_PICKER: ImagePicker.ImagePickerOptions = {
  mediaTypes: ['images'],
  allowsEditing: true,
  aspect: [3, 4],
  quality: 0.6,
  base64: true,
};

async function pedirPermiso(origen: OrigenImagen): Promise<boolean> {
  const respuesta =
    origen === 'camara'
      ? await ImagePicker.requestCameraPermissionsAsync()
      : await ImagePicker.requestMediaLibraryPermissionsAsync();

  if (respuesta.granted) return true;

  const recurso = origen === 'camara' ? 'la camara' : 'tus fotos';
  Alert.alert(
    'Permiso necesario',
    `Clothes necesita acceso a ${recurso} para agregar prendas.`,
    respuesta.canAskAgain
      ? [{ text: 'Entendido' }]
      : [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Abrir ajustes', onPress: () => Linking.openSettings() },
        ],
  );
  return false;
}

export function useArmario() {
  const { prendas, outfits, agregarPrenda, eliminarPrenda, reemplazarOutfits, toggleFavorito } =
    useArmarioContext();

  // --- Subir prenda ---
  const [imagen, setImagen] = useState<ImagenSeleccionada | null>(null);
  const [borrador, setBorrador] = useState<AnalisisPrenda>(BORRADOR_INICIAL);
  const [fuenteAnalisis, setFuenteAnalisis] = useState<FuenteIA | null>(null);
  const [analizando, setAnalizando] = useState(false);

  // --- Filtros ---
  const [filtroCategoria, setFiltroCategoria] = useState<Categoria | null>(null);
  const [filtroEstilo, setFiltroEstilo] = useState<Estilo | null>(null);

  // --- Outfits ---
  const [generando, setGenerando] = useState(false);
  const [fuenteOutfits, setFuenteOutfits] = useState<FuenteIA | null>(null);

  const prendasFiltradas = useMemo(
    () =>
      prendas.filter(
        (p) =>
          (filtroCategoria === null || p.categoria === filtroCategoria) &&
          (filtroEstilo === null || p.estilo === filtroEstilo),
      ),
    [prendas, filtroCategoria, filtroEstilo],
  );

  const faltantes = useMemo(() => calcularFaltantes(prendas), [prendas]);
  const favoritos = useMemo(() => outfits.filter((o) => o.favorito), [outfits]);

  const limpiarFiltros = useCallback(() => {
    setFiltroCategoria(null);
    setFiltroEstilo(null);
  }, []);

  const seleccionarImagen = useCallback(async (origen: OrigenImagen): Promise<boolean> => {
    if (!(await pedirPermiso(origen))) return false;

    const resultado =
      origen === 'camara'
        ? await ImagePicker.launchCameraAsync(OPCIONES_PICKER)
        : await ImagePicker.launchImageLibraryAsync(OPCIONES_PICKER);

    if (resultado.canceled || resultado.assets.length === 0) return false;

    const asset = resultado.assets[0];
    setImagen({ uri: asset.uri, base64: asset.base64, mimeType: asset.mimeType ?? 'image/jpeg' });
    setBorrador(BORRADOR_INICIAL);
    setFuenteAnalisis(null);
    return true;
  }, []);

  const analizar = useCallback(async () => {
    if (!imagen) return;
    setAnalizando(true);
    try {
      const { analisis, fuente } = await analizarPrenda(imagen);
      setBorrador(analisis);
      setFuenteAnalisis(fuente);
    } catch (e) {
      Alert.alert('No se pudo analizar', 'Intenta de nuevo o completa los datos manualmente.');
    } finally {
      setAnalizando(false);
    }
  }, [imagen]);

  const actualizarBorrador = useCallback((cambios: Partial<AnalisisPrenda>) => {
    setBorrador((prev) => ({ ...prev, ...cambios }));
  }, []);

  const descartarImagen = useCallback(() => {
    setImagen(null);
    setBorrador(BORRADOR_INICIAL);
    setFuenteAnalisis(null);
  }, []);

  const guardarPrenda = useCallback((): Prenda | null => {
    if (!imagen) return null;
    const tipo = borrador.tipo.trim() || borrador.categoria;
    const prenda: Prenda = {
      ...borrador,
      tipo,
      descripcion:
        borrador.descripcion.trim() ||
        `${tipo} ${borrador.color.toLowerCase()} de estilo ${borrador.estilo.toLowerCase()}.`,
      id: nuevoId(),
      uri: imagen.uri,
      creadaEn: Date.now(),
    };
    agregarPrenda(prenda);
    descartarImagen();
    return prenda;
  }, [imagen, borrador, agregarPrenda, descartarImagen]);

  const confirmarEliminar = useCallback(
    (prenda: Prenda) => {
      Alert.alert('Eliminar prenda', `Quieres quitar "${prenda.tipo}" de tu armario?`, [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Eliminar', style: 'destructive', onPress: () => eliminarPrenda(prenda.id) },
      ]);
    },
    [eliminarPrenda],
  );

  const generarOutfits = useCallback(
    async (ocasion: Ocasion) => {
      setGenerando(true);
      try {
        const { propuestas, fuente } = await proponerOutfits(prendas, ocasion);
        const faltan = calcularFaltantes(prendas);
        const nuevos: Outfit[] = propuestas.map((p) => ({
          ...p,
          id: nuevoId(),
          ocasion,
          favorito: false,
          completo: faltan.length === 0 && p.piezas.some((x) => x.categoria === 'Calzado'),
          creadoEn: Date.now(),
        }));
        reemplazarOutfits(nuevos);
        setFuenteOutfits(fuente);
      } catch (e) {
        Alert.alert('No se pudieron generar outfits', 'Intenta de nuevo en unos segundos.');
      } finally {
        setGenerando(false);
      }
    },
    [prendas, reemplazarOutfits],
  );

  return {
    // estado global
    prendas,
    outfits,
    favoritos,
    faltantes,
    iaRemotaDisponible,
    // armario y filtros
    prendasFiltradas,
    filtroCategoria,
    setFiltroCategoria,
    filtroEstilo,
    setFiltroEstilo,
    limpiarFiltros,
    confirmarEliminar,
    // subir prenda
    imagen,
    borrador,
    fuenteAnalisis,
    analizando,
    seleccionarImagen,
    analizar,
    actualizarBorrador,
    descartarImagen,
    guardarPrenda,
    // outfits
    generando,
    fuenteOutfits,
    generarOutfits,
    toggleFavorito,
  };
}
````

## File: src/services/colorimetria.ts
````typescript
import { ColorPrenda, Estilo, Ocasion } from '../types/prenda';

export const NEUTROS: ReadonlySet<ColorPrenda> = new Set<ColorPrenda>([
  'Negro',
  'Blanco',
  'Gris',
  'Beige',
  'Azul marino',
  'Denim',
]);

/** Pares de color que combinan bien (complementarios o analogos suaves). */
const PARES_ARMONICOS: ReadonlyArray<[ColorPrenda, ColorPrenda]> = [
  ['Azul', 'Naranja'],
  ['Azul', 'Marron'],
  ['Verde', 'Marron'],
  ['Verde', 'Rosa'],
  ['Morado', 'Amarillo'],
  ['Rojo', 'Azul marino'],
  ['Rosa', 'Azul'],
  ['Marron', 'Naranja'],
  ['Amarillo', 'Azul'],
];

export const esNeutro = (c: ColorPrenda): boolean => NEUTROS.has(c);

export function puntuacionColor(a: ColorPrenda, b: ColorPrenda): number {
  if (a === b) return esNeutro(a) ? 2 : 1; // monocromo
  if (esNeutro(a) && esNeutro(b)) return 3;
  if (esNeutro(a) || esNeutro(b)) return 3;
  const armonico = PARES_ARMONICOS.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
  return armonico ? 2 : -1;
}

export const ESTILOS_POR_OCASION: Record<Ocasion, Estilo[]> = {
  Casual: ['Casual', 'Urbano'],
  Diario: ['Casual', 'Urbano', 'Deportivo'],
  Fresco: ['Casual', 'Deportivo'],
  Elegante: ['Formal'],
};

export function explicarColores(colores: ColorPrenda[]): string {
  const unicos = Array.from(new Set(colores));
  if (unicos.length === 1) {
    return `Look monocromatico en ${unicos[0].toLowerCase()}, limpio y estilizado.`;
  }
  const neutros = unicos.filter(esNeutro);
  const vivos = unicos.filter((c) => !esNeutro(c));
  if (vivos.length === 0) {
    return `Base neutra (${unicos.join(', ').toLowerCase()}) que combina sin esfuerzo.`;
  }
  if (neutros.length > 0 && vivos.length === 1) {
    return `El ${neutros[0].toLowerCase()} equilibra el toque de ${vivos[0].toLowerCase()}.`;
  }
  return `Contraste de color entre ${vivos.join(' y ').toLowerCase()} con una base que lo suaviza.`;
}
````

## File: src/services/ia.ts
````typescript
/**
 * Fachada de IA: intenta Gemini si hay API key y, si falla o no hay clave,
 * usa la logica local. Para cambiar de proveedor solo hay que editar este archivo.
 */
import { GEMINI_API_KEY } from '../constants/config';
import { AnalisisPrenda, FuenteIA, ImagenSeleccionada, Ocasion, OutfitPropuesto, Prenda } from '../types/prenda';
import { analizarPrendaGemini, generarOutfitsGemini } from './iaGemini';
import { analizarPrendaLocal, describirOutfit, generarOutfitsLocal } from './iaLocal';

export const iaRemotaDisponible = GEMINI_API_KEY.trim().length > 0;

export async function analizarPrenda(
  imagen: ImagenSeleccionada,
): Promise<{ analisis: AnalisisPrenda; fuente: FuenteIA }> {
  if (iaRemotaDisponible && imagen.base64) {
    try {
      return { analisis: await analizarPrendaGemini(imagen), fuente: 'gemini' };
    } catch (e) {
      console.warn('[IA] Gemini fallo, usando analisis local:', e);
    }
  }
  return { analisis: await analizarPrendaLocal(imagen), fuente: 'local' };
}

export async function proponerOutfits(
  prendas: Prenda[],
  ocasion: Ocasion,
): Promise<{ propuestas: OutfitPropuesto[]; fuente: FuenteIA }> {
  if (iaRemotaDisponible) {
    try {
      const propuestas = await generarOutfitsGemini(prendas, ocasion);
      if (propuestas.length > 0) {
        return {
          propuestas: propuestas.map((p) => ({
            ...p,
            descripcion: p.descripcion || describirOutfit(p.piezas, ocasion),
          })),
          fuente: 'gemini',
        };
      }
    } catch (e) {
      console.warn('[IA] Gemini fallo, usando outfits locales:', e);
    }
  }
  await new Promise<void>((r) => setTimeout(r, 700));
  return { propuestas: generarOutfitsLocal(prendas, ocasion), fuente: 'local' };
}
````

## File: src/services/iaGemini.ts
````typescript
/**
 * Conector con la API multimodal de Gemini (REST).
 * Se usa solo si hay GEMINI_API_KEY en constants/config.ts.
 */
import { GEMINI_API_KEY, GEMINI_MODEL } from '../constants/config';
import {
  AnalisisPrenda,
  CATEGORIAS,
  COLORES,
  ESTILOS,
  ImagenSeleccionada,
  Ocasion,
  OutfitPropuesto,
  Prenda,
} from '../types/prenda';

type ParteGemini = { text: string } | { inlineData: { mimeType: string; data: string } };

interface RespuestaGemini {
  candidates?: { content?: { parts?: { text?: string }[] } }[];
}

const quitarTildes = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '');

function elegirDeLista<T extends string>(valor: unknown, opciones: readonly T[], porDefecto: T): T {
  if (typeof valor !== 'string') return porDefecto;
  const limpio = quitarTildes(valor).trim().toLowerCase();
  return opciones.find((o) => o.toLowerCase() === limpio) ?? porDefecto;
}

async function llamarGemini(partes: ParteGemini[]): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': GEMINI_API_KEY },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: partes }],
      generationConfig: { responseMimeType: 'application/json', temperature: 0.5 },
    }),
  });
  if (!res.ok) throw new Error(`Gemini respondio ${res.status}`);
  const data = (await res.json()) as RespuestaGemini;
  const texto = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!texto) throw new Error('Respuesta vacia de Gemini');
  return texto;
}

export async function analizarPrendaGemini(imagen: ImagenSeleccionada): Promise<AnalisisPrenda> {
  if (!imagen.base64) throw new Error('La imagen no tiene base64');
  const prompt = `Analiza la prenda de la foto. Responde SOLO JSON con esta forma:
{"categoria": uno de ${JSON.stringify(CATEGORIAS)},
 "color": el mas cercano de ${JSON.stringify(COLORES)},
 "estilo": uno de ${JSON.stringify(ESTILOS)},
 "tipo": tipo de prenda en espanol sin tildes (ej. Camiseta, Jean, Zapatillas),
 "descripcion": frase corta en espanol sin tildes (max 15 palabras)}`;

  const texto = await llamarGemini([
    { text: prompt },
    { inlineData: { mimeType: imagen.mimeType ?? 'image/jpeg', data: imagen.base64 } },
  ]);
  const raw = JSON.parse(texto) as Record<string, unknown>;
  return {
    categoria: elegirDeLista(raw.categoria, CATEGORIAS, 'Superior'),
    color: elegirDeLista(raw.color, COLORES, 'Negro'),
    estilo: elegirDeLista(raw.estilo, ESTILOS, 'Casual'),
    tipo: typeof raw.tipo === 'string' ? quitarTildes(raw.tipo).slice(0, 30) : 'Prenda',
    descripcion: typeof raw.descripcion === 'string' ? quitarTildes(raw.descripcion).slice(0, 120) : '',
  };
}

export async function generarOutfitsGemini(prendas: Prenda[], ocasion: Ocasion): Promise<OutfitPropuesto[]> {
  const inventario = prendas.map(({ id, categoria, color, estilo, tipo }) => ({ id, categoria, color, estilo, tipo }));
  const prompt = `Eres estilista. Con este inventario de prendas: ${JSON.stringify(inventario)}
propone hasta 3 outfits distintos para la ocasion "${ocasion}".
Cada outfit: 1 Superior, 1 Inferior, 1 Calzado si existe y opcionalmente 1 Abrigo o Accesorio.
Usa SOLO ids del inventario. Responde SOLO JSON:
{"outfits":[{"ids":["id1","id2"],"descripcion":"por que combinan (colorimetria, estilo y ocasion), max 30 palabras, espanol sin tildes"}]}`;

  const texto = await llamarGemini([{ text: prompt }]);
  const raw = JSON.parse(texto) as { outfits?: { ids?: unknown; descripcion?: unknown }[] };
  const porId = new Map(prendas.map((p) => [p.id, p]));

  return (raw.outfits ?? [])
    .map((o) => {
      const ids = Array.isArray(o.ids) ? o.ids.filter((x): x is string => typeof x === 'string') : [];
      const piezas = ids.map((id) => porId.get(id)).filter((p): p is Prenda => p !== undefined);
      return {
        piezas,
        descripcion: typeof o.descripcion === 'string' ? quitarTildes(o.descripcion) : '',
      };
    })
    .filter((o) => o.piezas.some((p) => p.categoria === 'Superior') && o.piezas.some((p) => p.categoria === 'Inferior'));
}
````

## File: src/services/iaLocal.ts
````typescript
/**
 * Logica local/simulada de respaldo. Funciona sin internet ni API key.
 * El analisis de imagen es una estimacion (no "ve" la foto): el usuario
 * puede corregir los datos antes de guardar.
 */
import {
  AnalisisPrenda,
  Categoria,
  CATEGORIAS,
  COLORES,
  ESTILOS,
  ImagenSeleccionada,
  Ocasion,
  OutfitPropuesto,
  Prenda,
} from '../types/prenda';
import { ESTILOS_POR_OCASION, explicarColores, puntuacionColor } from './colorimetria';

const esperar = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

function hash(texto: string): number {
  let h = 0;
  for (let i = 0; i < texto.length; i++) {
    h = (h * 31 + texto.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

const TIPOS: Record<Categoria, string[]> = {
  Superior: ['Camiseta', 'Camisa', 'Blusa', 'Sueter'],
  Inferior: ['Jean', 'Pantalon', 'Falda', 'Short'],
  Calzado: ['Zapatillas', 'Botines', 'Mocasines', 'Sandalias'],
  Abrigo: ['Chaqueta', 'Blazer', 'Abrigo', 'Hoodie'],
  Accesorio: ['Bolso', 'Gorra', 'Cinturon', 'Bufanda'],
};

export async function analizarPrendaLocal(imagen: ImagenSeleccionada): Promise<AnalisisPrenda> {
  await esperar(1200);
  const h = hash(imagen.uri);
  const categoria = CATEGORIAS[h % CATEGORIAS.length];
  const color = COLORES[(h >> 3) % COLORES.length];
  const estilo = ESTILOS[(h >> 6) % ESTILOS.length];
  const tipos = TIPOS[categoria];
  const tipo = tipos[(h >> 9) % tipos.length];
  return {
    categoria,
    color,
    estilo,
    tipo,
    descripcion: `${tipo} ${color.toLowerCase()} de estilo ${estilo.toLowerCase()}.`,
  };
}

/* ---------------- Outfits ---------------- */

export const CATEGORIAS_OBLIGATORIAS: Categoria[] = ['Superior', 'Inferior', 'Calzado'];

export function calcularFaltantes(prendas: Prenda[]): Categoria[] {
  return CATEGORIAS_OBLIGATORIAS.filter((c) => !prendas.some((p) => p.categoria === c));
}

function candidatos(prendas: Prenda[], categoria: Categoria, ocasion: Ocasion): Prenda[] {
  const deCategoria = prendas.filter((p) => p.categoria === categoria);
  const preferidos = deCategoria.filter((p) => ESTILOS_POR_OCASION[ocasion].includes(p.estilo));
  const lista = preferidos.length > 0 ? preferidos : deCategoria;
  return mezclar(lista).slice(0, 8);
}

function mezclar<T>(lista: T[]): T[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function puntuar(piezas: Prenda[], ocasion: Ocasion): number {
  let total = 0;
  for (let i = 0; i < piezas.length; i++) {
    if (ESTILOS_POR_OCASION[ocasion].includes(piezas[i].estilo)) total += 2;
    for (let j = i + 1; j < piezas.length; j++) {
      total += puntuacionColor(piezas[i].color, piezas[j].color);
    }
  }
  return total + Math.random() * 2; // variacion para que "Regenerar" proponga otras opciones
}

function elegirComplemento(base: Prenda[], prendas: Prenda[], ocasion: Ocasion): Prenda | undefined {
  const orden: Categoria[] = ocasion === 'Fresco' ? ['Accesorio'] : ['Abrigo', 'Accesorio'];
  for (const cat of orden) {
    const lista = candidatos(prendas, cat, ocasion);
    if (lista.length === 0) continue;
    return lista
      .map((p) => ({ p, s: base.reduce((acc, b) => acc + puntuacionColor(b.color, p.color), 0) }))
      .sort((a, b) => b.s - a.s)[0].p;
  }
  return undefined;
}

export function describirOutfit(piezas: Prenda[], ocasion: Ocasion): string {
  const colores = explicarColores(piezas.map((p) => p.color));
  const estilos = Array.from(new Set(piezas.map((p) => p.estilo.toLowerCase()))).join(' y ');
  return `${colores} Estilo ${estilos}, ideal para un plan ${ocasion.toLowerCase()}.`;
}

export function generarOutfitsLocal(prendas: Prenda[], ocasion: Ocasion, cantidad = 3): OutfitPropuesto[] {
  const superiores = candidatos(prendas, 'Superior', ocasion);
  const inferiores = candidatos(prendas, 'Inferior', ocasion);
  const calzados = candidatos(prendas, 'Calzado', ocasion);
  if (superiores.length === 0 || inferiores.length === 0) return [];

  const opcionesCalzado: (Prenda | undefined)[] = calzados.length > 0 ? calzados : [undefined];
  const combinaciones: { piezas: Prenda[]; puntaje: number }[] = [];

  for (const s of superiores) {
    for (const i of inferiores) {
      for (const c of opcionesCalzado) {
        const piezas = c ? [s, i, c] : [s, i];
        combinaciones.push({ piezas, puntaje: puntuar(piezas, ocasion) });
      }
    }
  }

  combinaciones.sort((a, b) => b.puntaje - a.puntaje);

  // Evita repetir la misma prenda superior si hay alternativas.
  const elegidas: Prenda[][] = [];
  const superioresUsados = new Set<string>();
  for (const combo of combinaciones) {
    if (elegidas.length >= cantidad) break;
    if (superioresUsados.has(combo.piezas[0].id) && superiores.length > elegidas.length) continue;
    superioresUsados.add(combo.piezas[0].id);
    elegidas.push(combo.piezas);
  }

  return elegidas.map((base) => {
    const complemento = elegirComplemento(base, prendas, ocasion);
    const piezas = complemento ? [...base, complemento] : base;
    return { piezas, descripcion: describirOutfit(piezas, ocasion) };
  });
}
````

## File: src/types/env.d.ts
````typescript
// Tipos para las variables de entorno publicas de Expo (.env / .env.local).
declare namespace NodeJS {
  interface ProcessEnv {
    EXPO_PUBLIC_GEMINI_API_KEY?: string;
    EXPO_PUBLIC_GEMINI_MODEL?: string;
  }
}
````

## File: src/types/prenda.ts
````typescript
export const CATEGORIAS = ['Superior', 'Inferior', 'Calzado', 'Abrigo', 'Accesorio'] as const;
export type Categoria = (typeof CATEGORIAS)[number];

export const ESTILOS = ['Casual', 'Formal', 'Urbano', 'Deportivo'] as const;
export type Estilo = (typeof ESTILOS)[number];

export const OCASIONES = ['Casual', 'Diario', 'Fresco', 'Elegante'] as const;
export type Ocasion = (typeof OCASIONES)[number];

export const COLORES = [
  'Negro',
  'Blanco',
  'Gris',
  'Beige',
  'Azul marino',
  'Azul',
  'Denim',
  'Marron',
  'Verde',
  'Rojo',
  'Rosa',
  'Amarillo',
  'Morado',
  'Naranja',
] as const;
export type ColorPrenda = (typeof COLORES)[number];

export const COLOR_HEX: Record<ColorPrenda, string> = {
  Negro: '#1A1A1A',
  Blanco: '#FFFFFF',
  Gris: '#9E9E9E',
  Beige: '#D9C7A7',
  'Azul marino': '#1F2A4D',
  Azul: '#3B7DDD',
  Denim: '#5A7BA6',
  Marron: '#7B4B2A',
  Verde: '#3E8E5E',
  Rojo: '#D23B3B',
  Rosa: '#F2A7C3',
  Amarillo: '#F4C542',
  Morado: '#7D4FC9',
  Naranja: '#F08A3C',
};

export interface Prenda {
  id: string;
  uri: string;
  categoria: Categoria;
  color: ColorPrenda;
  tipo: string;
  estilo: Estilo;
  descripcion: string;
  creadaEn: number;
}

/** Datos que produce el analisis (IA o manual) antes de guardar. */
export type AnalisisPrenda = Pick<Prenda, 'categoria' | 'color' | 'tipo' | 'estilo' | 'descripcion'>;

export interface ImagenSeleccionada {
  uri: string;
  base64?: string | null;
  mimeType?: string;
}

export interface OutfitPropuesto {
  piezas: Prenda[];
  descripcion: string;
}

export interface Outfit extends OutfitPropuesto {
  id: string;
  ocasion: Ocasion;
  favorito: boolean;
  completo: boolean;
  creadoEn: number;
}

export type FuenteIA = 'gemini' | 'local';

export const BORRADOR_INICIAL: AnalisisPrenda = {
  categoria: 'Superior',
  color: 'Negro',
  tipo: '',
  estilo: 'Casual',
  descripcion: '',
};
````

## File: .gitignore
````
node_modules/
.expo/
dist/
web-build/
expo-env.d.ts
*.log
.DS_Store
.env*.local
````

## File: app.json
````json
{
  "expo": {
    "name": "Clothes",
    "slug": "clothes",
    "version": "1.0.0",
    "orientation": "portrait",
    "scheme": "clothes",
    "userInterfaceStyle": "light",
    "android": {
      "permissions": [
        "CAMERA",
        "READ_MEDIA_IMAGES"
      ]
    },
    "plugins": [
      "expo-router",
      [
        "expo-image-picker",
        {
          "photosPermission": "Clothes necesita acceso a tus fotos para agregar prendas a tu armario.",
          "cameraPermission": "Clothes necesita acceso a la camara para fotografiar tus prendas."
        }
      ]
    ],
    "experiments": {
      "typedRoutes": false
    }
  }
}
````

## File: package.json
````json
{
  "name": "clothes",
  "version": "1.0.0",
  "main": "expo-router/entry",
  "private": true,
  "scripts": {
    "start": "expo start",
    "android": "expo start --android",
    "typecheck": "tsc --noEmit",
    "doctor": "npx expo-doctor@latest"
  },
  "dependencies": {
    "@expo/metro-runtime": "~58.0.19",
    "@expo/vector-icons": "^15.0.2",
    "expo": "~58.1.2",
    "expo-constants": "~58.0.16",
    "expo-image-picker": "~58.0.10",
    "expo-linking": "~58.0.17",
    "expo-router": "~58.0.35",
    "expo-status-bar": "~58.0.6",
    "react": "19.3.0",
    "react-dom": "19.3.0",
    "react-native": "0.88.2",
    "react-native-safe-area-context": "~5.11.1",
    "react-native-screens": "~4.31.0",
    "react-native-web": "^0.21.4"
  },
  "devDependencies": {
    "@types/react": "^19.2.0",
    "typescript": "^5.9.2"
  }
}
````

## File: README.md
````markdown
# Clothes

App de armario inteligente: React Native + Expo Router (pestanas) + TypeScript.

## Autores
- Leslie Marin
- Andrés Moreira

## Problematica
La aplicación Clothes resuelve la dificultad diaria de organizar, visualizar y combinar las prendas disponibles en el armario, evitando la pérdida de tiempo al elegir qué vestir y el desaprovechamiento de ropa olvidada. Mediante el registro fotográfico y el análisis con inteligencia artificial, la herramienta automatiza la clasificación por categoría, color y estilo, generando sugerencias de conjuntos coherentes según cada ocasión para optimizar el uso del guardarropa personal.

## Modulos y funcionalidades
Navegación principal por pestañas (app/(tabs)/): Barra inferior configurada con 3 vistas conectadas mediante contexto global en tiempo real (Mi Armario, Subir Ropa y Outfits IA).

Gestión y visualización del armario (index.tsx y PrendaCard.tsx): Cuadrícula de prendas guardadas con contador total, etiquetas de categoría, color y estilo, sistema de filtros rápidos, eliminación de prendas y vista de estado vacío (EstadoVacio.tsx).

Registro y digitalización de prendas (agregar.tsx): Captura de fotografías desde la cámara o selección desde la galería (expo-image-picker), previsualización de imagen y edición manual mediante selectores (SelectorOpciones.tsx).

Análisis y recomendación con Inteligencia Artificial (services/): Módulo de reconocimiento de prendas y generación de conjuntos combinables por ocasión (outfits.tsx y OutfitCard.tsx), integrado con la API de Gemini (iaGemini.ts), reglas de colorimetría (colorimetria.ts) y modo de respaldo local sin conexión (iaLocal.ts).

Estado global y lógica desacoplada (ArmarioContext.tsx y useArmario.ts): Manejo centralizado del inventario, guardado de outfits favoritos, permisos del dispositivo y configuración del entorno ejecutándose en Expo.

## Requisitos

- Expo SDK 58 (React Native 0.88, React 19.3).
- Node.js 22.13 o superior (o 24.3+).

## Arranque rapido (Android con Expo Go)

```bash
cd clothes
npm install
npx expo install --fix
npx expo start
```

Escanea el QR con **Expo Go** (SDK 58) en Android. Telefono y PC en la misma
red WiFi; si no conecta, usa `npx expo start --tunnel`.

Si Expo Go dice que el proyecto usa un SDK no compatible, tu Expo Go es de otra
version: instala la de SDK 58 desde https://expo.dev/go, o conecta el telefono por
USB con depuracion activada y presiona `a` en la terminal de `npx expo start`.

`npm run doctor` revisa que todo este alineado.

## Activar IA real (Gemini)

1. Crea una clave en https://aistudio.google.com/apikey
2. Abre `.env.local` (raiz del proyecto) y pegala:
   ```
   EXPO_PUBLIC_GEMINI_API_KEY=tu_clave
   ```
3. Recarga la app por completo (Reload en el menu de Expo Go).

Sin clave, la app funciona en **modo local/simulado**. Si Gemini falla, vuelve
sola al modo local. `.env.local` no se sube a Git; `.env.example` sirve de plantilla.

> Las variables `EXPO_PUBLIC_` quedan visibles dentro de la app compilada.
> Para produccion, llama a Gemini desde un backend propio.

## Estructura

```
src/
  app/
    _layout.tsx            Provider global + Stack
    (tabs)/
      _layout.tsx          Barra de pestanas
      index.tsx            Mi Armario (grid 2 columnas + filtros)
      agregar.tsx          Subir Ropa (camara/galeria, analisis IA, edicion)
      outfits.tsx          Outfits IA (ocasion, regenerar, favoritos)
  components/              PrendaCard, OutfitCard, BotonPrimario, ChipFiltro,
                           SelectorOpciones, EstadoVacio, Aviso
  context/ArmarioContext.tsx  Estado global de prendas y outfits
  hooks/useArmario.ts         Permisos, picker, analisis, guardado, filtros, outfits
  services/
    ia.ts                  Fachada: Gemini si hay clave, si no local
    iaGemini.ts            Llamadas REST a Gemini (imagen + inventario)
    iaLocal.ts             Analisis simulado y generador de outfits local
    colorimetria.ts        Reglas de combinacion de colores
  constants/               theme.ts (paleta), config.ts (lee la IA desde .env)
  types/prenda.ts          Tipos y catalogos (categorias, estilos, colores)
  types/env.d.ts           Tipos de las variables EXPO_PUBLIC_
.env.local, .env.example, app.json, package.json, tsconfig.json   (raiz)
```

Expo Router detecta `src/app` automaticamente como carpeta de rutas.

## Notas

- Los datos viven en memoria: se pierden al cerrar la app. Para persistir,
  agrega `@react-native-async-storage/async-storage` y guarda `prendas`/`outfits`
  en `ArmarioContext`.
- `npm run typecheck` verifica tipos con TypeScript.
````

## File: tsconfig.json
````json
{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "strict": true
  },
  "include": [
    "**/*.ts",
    "**/*.tsx"
  ]
}
````
