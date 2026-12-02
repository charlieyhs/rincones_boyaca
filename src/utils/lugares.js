import { sitiosTuristicos } from '../data/sitios';
import { establecimientos } from '../data/establecimientos';
import { municipios } from '../data/municipios';
import { distanciaKm } from './geo';

/** Tipos de lugar, en el orden en que se muestran en las fichas. */
export const TIPOS = {
  ATRACTIVO: { singular: 'Atractivo turístico', plural: 'Atractivos turísticos', corto: 'Atractivos', color: '#009b77' },
  ACTIVIDAD: { singular: 'Actividad', plural: 'Actividades', corto: 'Actividades', color: '#d6336c' },
  RESTAURANTE: { singular: 'Restaurante', plural: 'Restaurantes', corto: 'Restaurantes', color: '#e8590c' },
  ALOJAMIENTO: { singular: 'Alojamiento', plural: 'Alojamientos', corto: 'Alojamientos', color: '#5c3bd6' },
};
export const ORDEN_TIPOS = Object.keys(TIPOS);

const UNIDADES = {
  ATRACTIVO: ['atractivo', 'atractivos'],
  ACTIVIDAD: ['actividad', 'actividades'],
  RESTAURANTE: ['restaurante', 'restaurantes'],
  ALOJAMIENTO: ['alojamiento', 'alojamientos'],
};

/** "1 atractivo", "3 restaurantes". */
export const textoConteo = (n, tipo) => `${n} ${UNIDADES[tipo][n === 1 ? 0 : 1]}`;

/** Atractivos, actividades, restaurantes y alojamientos en un solo catálogo. */
export const todosLosLugares = [...sitiosTuristicos, ...establecimientos];

const lugaresPorId = new Map(todosLosLugares.map((l) => [l.id, l]));
const municipiosPorSlug = new Map(municipios.map((m) => [m.slug, m]));

export const listarMunicipios = () => municipios;
export const obtenerLugar = (id) => lugaresPorId.get(id) ?? null;
export const obtenerMunicipio = (slug) => municipiosPorSlug.get(slug) ?? null;
export const tipoDe = (lugar) => lugar.tipo ?? 'ATRACTIVO';

export const lugaresDeMunicipio = (slug) => todosLosLugares.filter((l) => l.municipio === slug);

/** Cantidad de lugares por tipo: { ATRACTIVO: 3, RESTAURANTE: 1, ... }. */
export function contarPorTipo(lugares) {
  const conteo = Object.fromEntries(ORDEN_TIPOS.map((t) => [t, 0]));
  lugares.forEach((l) => { conteo[tipoDe(l)] += 1; });
  return conteo;
}

/** Copia de los lugares con `distancia` (km) desde `origen`, del más cercano al más lejano. */
export function ordenarPorDistancia(lugares, origen) {
  return lugares
    .map((l) => ({ ...l, distancia: distanciaKm(origen, l.coords) }))
    .sort((a, b) => a.distancia - b.distancia);
}

/** Otros lugares a menos de `radioKm` del lugar dado, del más cercano al más lejano. */
export function lugaresCercanos(lugar, radioKm = 20) {
  return ordenarPorDistancia(todosLosLugares.filter((l) => l.id !== lugar.id), lugar.coords)
    .filter((l) => l.distancia <= radioKm);
}

/** Los demás municipios con su `distancia` (km) en línea recta, del más cercano al más lejano. */
export function distanciasAMunicipios(municipio) {
  return ordenarPorDistancia(municipios.filter((m) => m.slug !== municipio.slug), municipio.coords);
}
