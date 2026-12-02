import { useEffect } from "react";
import { useMap } from "react-leaflet";
import { ZOOM_SIN_AGRUPAR } from "./MarcadoresAgrupados";

/** Zoom al enfocar un sitio: suficiente para que su pin no quede dentro de una burbuja. */
const ZOOM_SITIO = ZOOM_SIN_AGRUPAR;

/**
 * Centra el mapa en un sitio. `enfoque` es { sitio, id }: el id cambia en cada
 * solicitud para que pedir el mismo sitio dos veces vuelva a centrar el mapa.
 */
const EnfocarSitio = ({ enfoque }) => {
  const map = useMap();

  useEffect(() => {
    map.flyTo(enfoque.sitio.coords, ZOOM_SITIO);
  }, [enfoque, map]);

  return null;
};

export default EnfocarSitio;
