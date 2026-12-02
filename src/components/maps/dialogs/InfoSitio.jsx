import styles from "./InfoSito.module.css"
import { CameraAlt, Hiking, MonetizationOn, PushPin, RoomService, Star, Timeline, WatchLater } from "@mui/icons-material";
import { Box, CardMedia, Chip, Grid, LinearProgress, Paper, Typography } from "@mui/material";
import { colorCategoria } from "../../../utils/mapsUtil";
import { tipoDe } from "../../../utils/lugares";

const panel = {
    p: 3,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 2,
    height: "100%",
};

const filaInfo = { mb: 1, color: '#fff', display: 'flex', alignItems: 'center', gap: '5px' };

/**
 * Contenido de la ficha de un lugar. Los atractivos traen actividades, galería
 * y calificación; los establecimientos traen servicios. Cada bloque se muestra
 * solo si el lugar tiene esos datos.
 */
const InfoSitio = ({sitio}) => {
    const color = colorCategoria(sitio.categoria);
    const titulo = (Icono, texto) => (
        <Typography variant="h6" sx={{ color, mb: 2, display: "flex", alignItems: "center" }}>
            <Icono sx={{ mr: 1 }} />
            {texto}
        </Typography>
    );

    const chips = sitio.actividades?.length
        ? { icono: Hiking, texto: "Actividades populares", items: sitio.actividades.map((a) => ({ id: a.id, nombre: a.nombre })) }
        : sitio.servicios?.length
            ? { icono: RoomService, texto: "Servicios", items: sitio.servicios.map((s) => ({ id: s, nombre: s })) }
            : null;
    const tieneGaleria = sitio.galeria?.length > 0;
    const etiquetaPrecio = tipoDe(sitio) === "ATRACTIVO" ? "Entrada" : "Precio";

    return (
        <Grid container spacing={3}>
            <Grid container spacing={2} size={{ xs: 12 }}>
                {sitio.imagen && (
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <CardMedia
                            component="img"
                            image={sitio.imagen}
                            alt={sitio.nombre}
                            sx={{ height: 300, borderRadius: 2, mb: 2, border: `1px solid ${color}40` }}
                        />
                    </Grid>
                )}
                <Grid size={{ xs: 12, sm: sitio.imagen ? 6 : 12 }}>
                    <Typography variant="h6" sx={{ color, mb: 1 }}>
                        Descripción
                    </Typography>
                    <Typography variant="body1" sx={{ lineHeight: 1.7, mb: 3 }}>
                        {sitio.descripcion}
                    </Typography>
                </Grid>
            </Grid>

            {sitio.historia && (
                <Grid size={{ xs: 12 }}>
                    <Typography variant="h6" sx={{ color, mb: 1 }}>
                        Historia
                    </Typography>
                    <Typography variant="body1" sx={{ lineHeight: 1.7, whiteSpace: "pre-line" }}>
                        {sitio.historia}
                    </Typography>
                </Grid>
            )}

            {chips && (
                <Grid size={{ xs: 12, md: tieneGaleria ? 6 : 12 }}>
                    <Paper sx={panel}>
                        {titulo(chips.icono, chips.texto)}
                        {chips.items.map((item) => (
                            <Chip
                                key={item.id}
                                label={item.nombre}
                                size="small"
                                className={styles.chip_actividad}
                                sx={{ backgroundColor: `${color}20` }}
                            />
                        ))}
                    </Paper>
                </Grid>
            )}

            {tieneGaleria && (
                <Grid size={{ xs: 12, md: chips ? 6 : 12 }}>
                    <Paper sx={panel}>
                        {titulo(CameraAlt, "Galería")}
                        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                            {sitio.galeria.map((img, i) => (
                                <Box
                                    key={img.id}
                                    component="img"
                                    src={img.url}
                                    alt={`foto-${i}`}
                                    sx={{ width: 80, height: 80, borderRadius: 1, objectFit: "cover", border: `1px solid ${color}40` }}
                                />
                            ))}
                        </Box>
                    </Paper>
                </Grid>
            )}

            <Grid size={{ xs: 12 }}>
                <Paper sx={{ ...panel, mt: 2 }}>
                    {titulo(Timeline, "Información relevante")}
                    <Typography variant="body2" sx={filaInfo}>
                        <PushPin sx={{color: '#f43d72'}}/> Ubicación: {sitio.ubicacion}
                    </Typography>
                    {sitio.horario && (
                        <Typography variant="body2" sx={filaInfo}>
                            <WatchLater /> Horario: {sitio.horario}
                        </Typography>
                    )}
                    {sitio.precio && (
                        <Typography variant="body2" sx={{ ...filaInfo, mb: 0 }}>
                            <MonetizationOn sx={{color: '#eb974a'}} /> {etiquetaPrecio}: {sitio.precio}
                        </Typography>
                    )}
                </Paper>
            </Grid>

            {sitio.calificacion !== undefined && (
                <Grid size={{ xs: 12 }}>
                    <Box sx={{ mt: 3 }}>
                        <Typography variant="h6" sx={{ color, mb: 1, display: "flex", alignItems: "center" }}>
                            <Star sx={{ mr: 1 }} />
                            Calificación promedio
                        </Typography>
                        <LinearProgress
                            variant="determinate"
                            value={(sitio.calificacion / 5) * 100}
                            sx={{
                                height: 8,
                                borderRadius: 4,
                                backgroundColor: "rgba(255,255,255,0.1)",
                                "& .MuiLinearProgress-bar": { backgroundColor: color },
                            }}
                        />
                        <Typography sx={{ mt: 1 }}>
                            {sitio.calificacion} / 5 basado en {sitio.resenas} reseñas
                        </Typography>
                    </Box>
                </Grid>
            )}
        </Grid>
    );
};


export default InfoSitio;
