import { Link } from "react-router";
import { Box, Card, CardActionArea, CardContent, Chip, Grid, Typography } from "@mui/material";
import IconoTipo from "../components/lugares/IconoTipo";
import { ORDEN_TIPOS, contarPorTipo, listarMunicipios, lugaresDeMunicipio } from "../utils/lugares";

const municipios = [...listarMunicipios()]
  .map((m) => ({ ...m, conteo: contarPorTipo(lugaresDeMunicipio(m.slug)) }))
  .sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));

const MunicipiosPage = () => (
  <div className="pagina">
    <title>Municipios | Occimaps</title>
    <Typography variant="h4" component="h1" sx={{ fontWeight: "bold", color: "success.main" }}>
      Municipios del occidente
    </Typography>
    <Typography sx={{ mt: 1, mb: 3 }}>
      Elige un municipio para ver sus atractivos, actividades, restaurantes, alojamientos, planes y distancias.
    </Typography>

    <Grid container spacing={2.5}>
      {municipios.map((m) => (
        <Grid key={m.slug} size={{ xs: 12, sm: 6, md: 4 }}>
          <Card sx={{ height: "100%", borderRadius: 3, boxShadow: 2, overflow: "hidden" }}>
            <CardActionArea
              component={Link}
              to={`/municipios/${m.slug}`}
              sx={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "stretch" }}
            >
              <Box sx={{ p: 2, color: "#fff", background: "linear-gradient(120deg, #003d2e 0%, #009b77 70%, #00b4c8 100%)" }}>
                <Typography variant="h6" component="h2" sx={{ fontWeight: 800 }}>{m.nombre}</Typography>
                <Typography variant="body2" sx={{ color: "#ffc233", fontWeight: 600 }}>{m.destacado}</Typography>
              </Box>
              <CardContent sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 1.5 }}>
                <Typography variant="body2" color="text.secondary" sx={{ flex: 1 }}>{m.resumen}</Typography>
                <Box sx={{ display: "flex", gap: 0.5, flexWrap: "wrap" }}>
                  {ORDEN_TIPOS.map((tipo) => (
                    <Chip
                      key={tipo}
                      size="small"
                      variant="outlined"
                      icon={<IconoTipo tipo={tipo} />}
                      label={m.conteo[tipo]}
                    />
                  ))}
                </Box>
              </CardContent>
            </CardActionArea>
          </Card>
        </Grid>
      ))}
    </Grid>
  </div>
);

export default MunicipiosPage;
