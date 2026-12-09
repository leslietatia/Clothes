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
