import { Hiking, Hotel, Landscape, Restaurant } from "@mui/icons-material";

const ICONOS = {
  ATRACTIVO: Landscape,
  ACTIVIDAD: Hiking,
  RESTAURANTE: Restaurant,
  ALOJAMIENTO: Hotel,
};

/** Icono de MUI que representa el tipo de lugar. */
const IconoTipo = ({ tipo, ...props }) => {
  const Icono = ICONOS[tipo] ?? Landscape;
  return <Icono {...props} />;
};

export default IconoTipo;
