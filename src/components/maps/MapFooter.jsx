import styles from './mapa.module.css';
import { IconButton } from '@mui/material';
import { useCallback, useState } from 'react';
import { Circle, ExpandLess, ExpandMore, MyLocation } from '@mui/icons-material';
import { coloresCategorias } from '../../utils/mapsUtil';

/** En pantallas pequeñas la leyenda arranca plegada para no tapar el mapa. */
const leyendaAbiertaInicial = () => {
  try {
    return window.matchMedia('(min-width: 769px)').matches;
  } catch {
    return true;
  }
};

const MapFooter = ({ mapStyle, setMapStyle, setUserLocation }) => {
  const [leyendaAbierta, setLeyendaAbierta] = useState(leyendaAbiertaInicial);

  const mapModes = [
    { id: 'satellite', label: 'Satélite' },
    { id: 'street', label: 'Mapa' },
    { id: 'smooth', label: 'Suave' },
  ];

  const getCurrentLocation = useCallback(() => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            setUserLocation([
              position.coords.latitude,
              position.coords.longitude
            ]);
          },
          (error) => {
            console.error('Error obteniendo ubicación:', error);
            alert('No se pudo obtener tu ubicación. Verifica los permisos del navegador.');
          }
        );
      } else {
        alert('Tu navegador no soporta geolocalización.');
      }
    }, [setUserLocation]);

  return (
    <div className={styles.map_footer}>
      <div className={`${styles.glass_panel} ${styles.leyenda}`}>
        <button
          type="button"
          className={styles.leyendaBoton}
          onClick={() => setLeyendaAbierta((abierta) => !abierta)}
          aria-expanded={leyendaAbierta}
          aria-controls="leyenda-mapa"
        >
          Leyenda
          {leyendaAbierta ? <ExpandMore fontSize="small" /> : <ExpandLess fontSize="small" />}
        </button>
        {leyendaAbierta && (
          <ul id="leyenda-mapa" className={styles.leyendaLista}>
            {coloresCategorias.map(({ color, id, label }) => (
              <li key={id}>
                <Circle sx={{ color, fontSize: 16 }} />
                {label}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className={`${styles.glass_panel} ${styles.mapButtonsContainer}`}>
        {mapModes.map(({ id, label }) => (
          <button
            key={id}
            className={`${styles.map_button} ${mapStyle === id ? styles.active : ''}`}
            onClick={() => setMapStyle(id)}
            aria-pressed={mapStyle === id}
          >
            {label}
          </button>
        ))}

      </div>
      {/* Botón de ubicación flotante */}
      <IconButton 
        onClick={getCurrentLocation}
        className={styles.locationButton}
        title="Mostrar mi ubicación"
        aria-label="Mostrar mi ubicación">
        <MyLocation />
      </IconButton>
    </div>
  );
};


export default MapFooter;