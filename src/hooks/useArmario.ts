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
