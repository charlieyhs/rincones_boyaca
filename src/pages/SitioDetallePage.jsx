import { useState } from "react";
import { Link, useParams } from "react-router";
import { Box, Breadcrumbs, Button, Chip, Grid, Paper, ToggleButton, ToggleButtonGroup, Typography } from "@mui/material";
import { ArrowBack } from "@mui/icons-material";
import InfoSitio from "../components/maps/dialogs/InfoSitio";
import ComoLlegar from "../components/maps/dialogs/ComoLlegar";
import TarjetaPlan from "../components/planes/TarjetaPlan";
import TarjetaLugar from "../components/lugares/TarjetaLugar";
import IconoTipo from "../components/lugares/IconoTipo";
import NoEncontradoPage from "./NoEncontradoPage";
import { planesConSitio } from "../utils/planes";
import { ORDEN_TIPOS, TIPOS, lugaresCercanos, obtenerLugar, obtenerMunicipio, tipoDe } from "../utils/lugares";
import { colorCategoria } from "../utils/mapsUtil";

const MAX_CERCANOS = 6;

const SitioDetallePage = () => {
  const { id } = useParams();
  const sitio = obtenerLugar(id);
  const [filtroCercanos, setFiltroCercanos] = useState("TODOS");

  if (!sitio) return <NoEncontradoPage mensaje="Este lugar no existe." />;

  const tipo = tipoDe(sitio);
  const color = colorCategoria(sitio.categoria);
  const municipio = obtenerMunicipio(sitio.municipio);
  const planes = planesConSitio(sitio.id);
  const cercanos = lugaresCercanos(sitio);
  const cercanosVisibles = cercanos
    .filter((l) => filtroCercanos === "TODOS" || tipoDe(l) === filtroCercanos)
    .slice(0, MAX_CERCANOS);
  const tiposCercanos = ORDEN_TIPOS.filter((t) => cercanos.some((l) => tipoDe(l) === t));

  return (
    <div className="pagina">
      <title>{`${sitio.nombre} | Occimaps`}</title>

      <Box sx={{ display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap", mb: 2 }}>
        <Button component={Link} to="/" startIcon={<ArrowBack />} color="success">
          Volver al mapa
        </Button>
        {municipio && (
          <Breadcrumbs aria-label="Ubicación">
            <Link to="/municipios">Municipios</Link>
            <Link to={`/municipios/${municipio.slug}`}>{municipio.nombre}</Link>
            <Typography color="text.primary">{sitio.nombre}</Typography>
          </Breadcrumbs>
        )}
      </Box>

      {/* Mismo estilo oscuro que la ficha del diálogo, para reutilizar InfoSitio y ComoLlegar */}
      <Paper
        sx={{
          p: { xs: 2, sm: 4 }, borderRadius: 3, color: "#fff",
          background: "linear-gradient(145deg, #003d2e 0%, #006b5a 100%)",
          border: `1px solid ${color}40`,
        }}
      >
        <Typography variant="h4" component="h1" sx={{ color, fontWeight: "bold" }}>{sitio.nombre}</Typography>
        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: 1, mb: 3 }}>
          <Chip
            icon={<IconoTipo tipo={tipo} sx={{ color: "#fff !important" }} />}
            label={TIPOS[tipo].singular}
            size="small"
            sx={{ bgcolor: color, color: "#fff" }}
          />
          {tipo === "ATRACTIVO" && sitio.categoria && (
            <Chip label={sitio.categoria} size="small" variant="outlined" sx={{ color: "#fff", borderColor: color }} />
          )}
          {sitio.demo && <Chip label="Ejemplo" size="small" color="warning" />}
        </Box>
        <InfoSitio sitio={sitio} />
        <Box sx={{ mt: 3 }}>
          <ComoLlegar sitio={sitio} />
        </Box>
      </Paper>

      <Typography variant="h5" component="h2" sx={{ fontWeight: "bold", color: "success.main", mt: 4, mb: 1 }}>
        Cerca de aquí
      </Typography>
      {cercanos.length === 0 ? (
        <Typography>No hay otros lugares registrados en los alrededores.</Typography>
      ) : (
        <>
          <ToggleButtonGroup
            value={filtroCercanos}
            exclusive
            onChange={(_, valor) => valor && setFiltroCercanos(valor)}
            size="small"
            color="primary"
            sx={{ mb: 2, flexWrap: "wrap" }}
          >
            <ToggleButton value="TODOS">Todo</ToggleButton>
            {tiposCercanos.map((t) => (
              <ToggleButton key={t} value={t} sx={{ gap: 0.5 }}>
                <IconoTipo tipo={t} fontSize="small" /> {TIPOS[t].corto}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
          <Grid container spacing={2}>
            {cercanosVisibles.map((lugar) => (
              <Grid key={lugar.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <TarjetaLugar lugar={lugar} mostrarTipo />
              </Grid>
            ))}
          </Grid>
          <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1 }}>
            Distancias en línea recta.
          </Typography>
        </>
      )}

      {(tipo === "ATRACTIVO" || planes.length > 0) && (
        <>
          <Typography variant="h5" component="h2" sx={{ fontWeight: "bold", color: "success.main", mt: 4, mb: 2 }}>
            Planes que pasan por aquí
          </Typography>
          {planes.length === 0 ? (
            <Typography>Todavía no hay planes publicados que incluyan este sitio.</Typography>
          ) : (
            <Grid container spacing={3}>
              {planes.map((plan) => (
                <Grid key={plan.id} size={{ xs: 12, sm: 6, md: 4 }}>
                  <TarjetaPlan plan={plan} />
                </Grid>
              ))}
            </Grid>
          )}
        </>
      )}
    </div>
  );
};

export default SitioDetallePage;
