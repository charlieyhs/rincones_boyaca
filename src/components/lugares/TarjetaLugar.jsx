import { Link } from "react-router";
import { Box, Card, CardActionArea, CardContent, CardMedia, Chip, Typography } from "@mui/material";
import { NearMe } from "@mui/icons-material";
import IconoTipo from "./IconoTipo";
import { TIPOS, tipoDe } from "../../utils/lugares";
import { formatearDistancia } from "../../utils/geo";
import { truncar } from "../../utils/texto";

/**
 * Tarjeta que lleva a la ficha de un lugar. Si el lugar trae `distancia` (km),
 * la muestra con el texto `referencia` ("del casco urbano", "de aquí"...).
 */
const TarjetaLugar = ({ lugar, referencia = "de aquí", mostrarTipo = false }) => {
  const tipo = tipoDe(lugar);
  const { color, singular } = TIPOS[tipo];

  return (
    <Card sx={{ height: "100%", borderRadius: 3, boxShadow: 2 }}>
      <CardActionArea
        component={Link}
        to={`/sitios/${lugar.id}`}
        sx={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "stretch" }}
      >
        {lugar.imagen ? (
          <CardMedia component="img" image={lugar.imagen} alt={lugar.nombre} sx={{ height: 140 }} loading="lazy" />
        ) : (
          <Box
            sx={{
              height: 90, display: "flex", alignItems: "center", justifyContent: "center",
              background: `linear-gradient(135deg, ${color} 0%, ${color}b3 100%)`, color: "#fff",
            }}
          >
            <IconoTipo tipo={tipo} sx={{ fontSize: 40 }} />
          </Box>
        )}
        <CardContent sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 0.75 }}>
          <Box sx={{ display: "flex", gap: 0.5, flexWrap: "wrap" }}>
            {mostrarTipo && (
              <Chip size="small" label={singular} sx={{ bgcolor: color, color: "#fff" }} />
            )}
            {lugar.demo && <Chip size="small" color="warning" variant="outlined" label="Ejemplo" />}
          </Box>
          <Typography variant="subtitle1" component="h3" sx={{ fontWeight: "bold", lineHeight: 1.3 }}>
            {lugar.nombre}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ flex: 1 }}>
            {truncar(lugar.descripcion, 110)}
          </Typography>
          {lugar.precio && (
            <Typography variant="body2" sx={{ fontWeight: 600, color: "success.main" }}>
              {lugar.precio}
            </Typography>
          )}
          {lugar.distancia !== undefined && (
            <Typography variant="caption" color="text.secondary" sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <NearMe sx={{ fontSize: 14 }} />
              A {formatearDistancia(lugar.distancia)} {referencia}
            </Typography>
          )}
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default TarjetaLugar;
