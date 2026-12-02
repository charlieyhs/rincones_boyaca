import { useMemo } from "react";
import { Link } from "react-router";
import { MapContainer, Marker, Popup, TileLayer, ZoomControl } from "react-leaflet";
import AjustarRecorrido from "../planes/AjustarRecorrido";
import { colorMarcadorPosicion, marcadorMunicipio } from "../../utils/mapsUtil";
import { TIPOS, tipoDe } from "../../utils/lugares";

/**
 * Mapa pequeño con los lugares de una ficha. `centro` (opcional) es un
 * municipio que se marca con su etiqueta; el encuadre incluye todo.
 */
const MapaLugares = ({ lugares, centro }) => {
  const coords = useMemo(
    () => [...(centro ? [centro.coords] : []), ...lugares.map((l) => l.coords)],
    [lugares, centro],
  );

  return (
    <MapContainer
      center={coords[0] ?? [5.6, -74]}
      zoom={14}
      zoomControl={false}
      scrollWheelZoom={false}
      style={{ height: "100%", width: "100%", borderRadius: 12 }}
    >
      <TileLayer
        url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}"
        attribution="&copy; Esri, HERE, Garmin, OpenStreetMap contributors"
      />
      <ZoomControl position="topright" />
      <AjustarRecorrido coords={coords} />

      {centro && <Marker position={centro.coords} icon={marcadorMunicipio(centro.nombre)} />}

      {lugares.map((lugar) => (
        <Marker key={lugar.id} position={lugar.coords} icon={colorMarcadorPosicion(lugar.categoria)}>
          <Popup>
            <div style={{ padding: 12, minWidth: 170 }}>
              <small>{TIPOS[tipoDe(lugar)].singular}</small>
              <strong style={{ display: "block", margin: "2px 0 8px" }}>{lugar.nombre}</strong>
              <Link to={`/sitios/${lugar.id}`}>Ver ficha →</Link>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default MapaLugares;
