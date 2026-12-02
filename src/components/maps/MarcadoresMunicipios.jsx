import { useMemo, useState } from "react";
import L from "leaflet";
import { Marker, Popup, Tooltip, useMap, useMapEvents } from "react-leaflet";
import PopupMunicipio from "./PopupMunicipio";
import { marcadorMunicipio } from "../../utils/mapsUtil";
import { lugaresDeMunicipio } from "../../utils/lugares";

// Tamaño aproximado de la etiqueta en pantalla (fuente de 12px en negrita).
const ANCHO_LETRA = 7.2;
const RELLENO = 24;
const ALTO = 22;
const SEPARACION = 4;

/** Posiciones del nombre respecto al punto, en orden de preferencia. */
const POSICIONES = ["abajo", "derecha", "izquierda"];

/** Caja que ocupa el nombre en cada posición (debe coincidir con app.css). */
function cajaEtiqueta(punto, nombre, posicion) {
  const ancho = nombre.length * ANCHO_LETRA + RELLENO;
  const s = SEPARACION;
  if (posicion === "derecha") {
    return L.bounds([punto.x + 9 - s, punto.y - ALTO / 2 - s], [punto.x + 9 + ancho + s, punto.y + ALTO / 2 + s]);
  }
  if (posicion === "izquierda") {
    return L.bounds([punto.x - 9 - ancho - s, punto.y - ALTO / 2 - s], [punto.x - 9 + s, punto.y + ALTO / 2 + s]);
  }
  return L.bounds([punto.x - ancho / 2 - s, punto.y + 9], [punto.x + ancho / 2 + s, punto.y + 9 + ALTO + s]);
}

/**
 * Decide qué municipios muestran su nombre y dónde (abajo, derecha o izquierda
 * del punto). Primero van los que tienen más lugares; si en ninguna posición el
 * nombre cabe sin chocar ni salirse del mapa, el municipio se muestra solo con
 * el punto (el nombre aparece al pasar el mouse o al acercar el mapa).
 */
function nombresVisibles(map, municipios, lugares, zoom) {
  const prioridad = [...municipios].sort(
    (a, b) => lugaresDeMunicipio(b.slug).length - lugaresDeMunicipio(a.slug).length,
  );
  // Ningún nombre puede tapar los puntos de los municipios ni los pines y
  // burbujas de los lugares (que se dibujan encima de su coordenada). Cada
  // obstáculo recuerda de qué municipio es: el nombre de un municipio puede
  // quedar junto a su propio punto y sus propios lugares, que suelen rodearlo.
  const obstaculos = [
    ...municipios.map((m) => {
      const p = map.project(m.coords, zoom);
      return { municipio: m.slug, caja: L.bounds([p.x - 7, p.y - 7], [p.x + 7, p.y + 7]) };
    }),
    ...lugares.map((l) => {
      const p = map.project(l.coords, zoom);
      return { municipio: l.municipio, caja: L.bounds([p.x - 22, p.y - 50], [p.x + 22, p.y]) };
    }),
  ];
  // Área visible del mapa: un nombre que se saldría por el borde se corta.
  const vista = map.getPixelBounds();
  const ubicacion = new Map();
  for (const m of prioridad) {
    const punto = map.project(m.coords, zoom);
    const posicion = POSICIONES.find((pos) => {
      const caja = cajaEtiqueta(punto, m.nombre, pos);
      const cabe = !vista.contains(punto) || vista.contains(caja);
      return cabe && !obstaculos.some((o) => o.municipio !== m.slug && o.caja.intersects(caja));
    });
    if (posicion) {
      // Un nombre ya puesto bloquea a todos, incluido su propio municipio.
      obstaculos.push({ municipio: null, caja: cajaEtiqueta(punto, m.nombre, posicion) });
      ubicacion.set(m.slug, posicion);
    }
  }
  return ubicacion;
}

/** Marcadores de los municipios con su ficha resumida en un popup. */
const MarcadoresMunicipios = ({ municipios, lugares = [] }) => {
  const map = useMap();
  // Se recalcula al terminar cada movimiento o zoom (moveend cubre los dos).
  const [vista, setVista] = useState(() => ({ zoom: map.getZoom(), centro: map.getCenter() }));
  useMapEvents({ moveend: () => setVista({ zoom: map.getZoom(), centro: map.getCenter() }) });

  const ubicacion = useMemo(
    () => nombresVisibles(map, municipios, lugares, vista.zoom),
    [map, municipios, lugares, vista],
  );

  return municipios.map((municipio) => {
    const posicion = ubicacion.get(municipio.slug) ?? null;
    const conNombre = posicion !== null;
    return (
      <Marker
        key={`municipio-${municipio.slug}-${posicion}`}
        position={municipio.coords}
        icon={marcadorMunicipio(municipio.nombre, posicion)}
        zIndexOffset={-100}
        alt={municipio.nombre}
      >
        {!conNombre && <Tooltip direction="bottom" offset={[0, 8]}>{municipio.nombre}</Tooltip>}
        <Popup maxWidth={300} className="custom-popup">
          <PopupMunicipio municipio={municipio} />
        </Popup>
      </Marker>
    );
  });
};

export default MarcadoresMunicipios;
