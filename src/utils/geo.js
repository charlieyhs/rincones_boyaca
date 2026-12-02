/** Distancia en línea recta entre dos coordenadas [lat, lng], en km. */
export function distanciaKm([lat1, lng1], [lat2, lng2]) {
  const rad = (g) => (g * Math.PI) / 180;
  const dLat = rad(lat2 - lat1);
  const dLng = rad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

const formatoKm = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 1 });

/** "850 m" o "12,3 km". */
export function formatearDistancia(km) {
  if (km < 1) return `${Math.round(km * 1000 / 10) * 10} m`;
  return `${formatoKm.format(km)} km`;
}
