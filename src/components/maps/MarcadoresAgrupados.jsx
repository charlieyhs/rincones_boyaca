import { Fragment, useMemo, useState } from "react";
import L from "leaflet";
import { Marker, useMap, useMapEvents } from "react-leaflet";
import { marcadorGrupo } from "../../utils/mapsUtil";

/** Pines a menos de esta distancia en pantalla se juntan en una burbuja. */
const RADIO_PX = 44;
/** Desde este zoom ya no se agrupa: cada lugar se ve con su propio pin. */
export const ZOOM_SIN_AGRUPAR = 16;

/**
 * Agrupa los lugares por cercanía en pantalla para el zoom dado: junta los dos
 * grupos más próximos mientras sus centros queden a menos de RADIO_PX, para que
 * dos burbujas nunca terminen encimadas.
 */
function agrupar(map, lugares, zoom) {
  if (zoom >= ZOOM_SIN_AGRUPAR) return lugares.map((l) => [l]);
  const grupos = lugares.map((l) => ({ punto: map.project(l.coords, zoom), lugares: [l] }));

  for (;;) {
    let par = null;
    let menor = RADIO_PX;
    for (let i = 0; i < grupos.length; i++) {
      for (let j = i + 1; j < grupos.length; j++) {
        const d = grupos[i].punto.distanceTo(grupos[j].punto);
        if (d <= menor) { menor = d; par = [i, j]; }
      }
    }
    if (!par) break;
    const [a, b] = [grupos[par[0]], grupos[par[1]]];
    const na = a.lugares.length;
    const nb = b.lugares.length;
    a.punto = L.point(
      (a.punto.x * na + b.punto.x * nb) / (na + nb),
      (a.punto.y * na + b.punto.y * nb) / (na + nb),
    );
    a.lugares.push(...b.lugares);
    grupos.splice(par[1], 1);
  }
  return grupos.map((g) => g.lugares);
}

const centroide = (lugares) => [
  lugares.reduce((suma, l) => suma + l.coords[0], 0) / lugares.length,
  lugares.reduce((suma, l) => suma + l.coords[1], 0) / lugares.length,
];

/**
 * Pinta los lugares agrupando los que se tapan entre sí. Un grupo se muestra
 * como burbuja con el número de lugares; al tocarla el mapa se acerca hasta
 * separarlos. `renderMarcador(lugar)` dibuja el pin de un lugar suelto.
 */
const MarcadoresAgrupados = ({ lugares, renderMarcador }) => {
  const map = useMap();
  const [zoom, setZoom] = useState(() => map.getZoom());
  useMapEvents({ zoomend: () => setZoom(map.getZoom()) });

  const grupos = useMemo(() => agrupar(map, lugares, zoom), [map, lugares, zoom]);

  return grupos.map((grupo) => {
    if (grupo.length === 1) {
      return <Fragment key={grupo[0].id}>{renderMarcador(grupo[0])}</Fragment>;
    }
    const nombres = grupo.map((l) => l.nombre).join(", ");
    return (
      <Marker
        key={grupo.map((l) => l.id).join("|")}
        position={centroide(grupo)}
        icon={marcadorGrupo(grupo)}
        title={`${grupo.length} lugares: ${nombres}`}
        eventHandlers={{
          click: () => map.flyToBounds(L.latLngBounds(grupo.map((l) => l.coords)), {
            padding: [60, 60],
            maxZoom: ZOOM_SIN_AGRUPAR,
          }),
        }}
      />
    );
  });
};

export default MarcadoresAgrupados;
