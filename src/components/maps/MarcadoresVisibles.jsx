import { useEffect } from "react";
import L from 'leaflet';
import { useMap } from "react-leaflet";

/** Encuadra los lugares y municipios visibles cada vez que cambian los filtros. */
const MarcadoresVisibles = ({ sitios, municipios = [] }) => {
  const map = useMap();

  useEffect(() => {
    const coords = [...sitios, ...municipios].map((s) => s.coords);
    if (coords.length > 0) {
      const bounds = L.latLngBounds(coords);
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });
    }
  }, [sitios, municipios, map]);
  
  return null;
};
export default MarcadoresVisibles;