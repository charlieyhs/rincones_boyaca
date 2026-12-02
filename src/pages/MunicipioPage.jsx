import { useState } from "react";
import { Link, useParams } from "react-router";
import {
  Alert, Box, Button, Chip, Grid, Paper, Tab, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Tabs, Typography,
} from "@mui/material";
import { ArrowBack, Directions, Map, Route, Tour } from "@mui/icons-material";
import NoEncontradoPage from "./NoEncontradoPage";
import TarjetaLugar from "../components/lugares/TarjetaLugar";
import TarjetaPlan from "../components/planes/TarjetaPlan";
import MapaLugares from "../components/lugares/MapaLugares";
import IconoTipo from "../components/lugares/IconoTipo";
import {
  ORDEN_TIPOS, TIPOS, contarPorTipo, distanciasAMunicipios, lugaresDeMunicipio,
  obtenerMunicipio, ordenarPorDistancia, textoConteo, tipoDe,
} from "../utils/lugares";
import { planesEnMunicipio } from "../utils/planes";
import { formatearDistancia } from "../utils/geo";

const Vacio = ({ children }) => (
  <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, textAlign: "center", color: "text.secondary" }}>
    {children}
  </Paper>
);

const GrillaLugares = ({ lugares, municipio, tipo }) =>
  lugares.length === 0 ? (
    <Vacio>
      Todavía no hay {TIPOS[tipo].plural.toLowerCase()} registrados en {municipio.nombre}.
    </Vacio>
  ) : (
    <Grid container spacing={2}>
      {lugares.map((lugar) => (
        <Grid key={lugar.id} size={{ xs: 12, sm: 6, md: 4 }}>
          <TarjetaLugar lugar={lugar} referencia="del casco urbano" />
        </Grid>
      ))}
    </Grid>
  );

const TablaDistancias = ({ municipio }) => (
  <>
    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
      Distancias en línea recta desde el casco urbano de {municipio.nombre}. Por carretera el
      recorrido suele ser más largo; usa “Cómo llegar” para ver la ruta real.
    </Typography>
    <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Municipio</TableCell>
            <TableCell align="right">Distancia</TableCell>
            <TableCell align="right" />
          </TableRow>
        </TableHead>
        <TableBody>
          {distanciasAMunicipios(municipio).map((m) => (
            <TableRow key={m.slug} hover>
              <TableCell>
                <Link to={`/municipios/${m.slug}`}>{m.nombre}</Link>
              </TableCell>
              <TableCell align="right">{formatearDistancia(m.distancia)}</TableCell>
              <TableCell align="right">
                <Button
                  size="small"
                  component="a"
                  href={`https://www.google.com/maps/dir/?api=1&origin=${municipio.coords.join(",")}&destination=${m.coords.join(",")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  startIcon={<Directions />}
                >
                  Ruta
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  </>
);

const MunicipioPage = () => {
  const { slug } = useParams();
  const municipio = obtenerMunicipio(slug);
  const [pestana, setPestana] = useState(ORDEN_TIPOS[0]);

  if (!municipio) return <NoEncontradoPage mensaje="Este municipio no existe." />;

  const lugares = ordenarPorDistancia(lugaresDeMunicipio(municipio.slug), municipio.coords);
  const conteo = contarPorTipo(lugares);
  const planes = planesEnMunicipio(municipio.slug);
  const hayEjemplos = lugares.some((l) => l.demo);

  const pestanas = [
    ...ORDEN_TIPOS.map((tipo) => ({
      id: tipo, label: `${TIPOS[tipo].corto} (${conteo[tipo]})`, icon: <IconoTipo tipo={tipo} />,
    })),
    { id: "PLANES", label: `Planes (${planes.length})`, icon: <Tour /> },
    { id: "DISTANCIAS", label: "Distancias", icon: <Route /> },
  ];

  return (
    <div className="pagina">
      <title>{`${municipio.nombre} | Occimaps`}</title>

      <Button component={Link} to="/municipios" startIcon={<ArrowBack />} color="success" sx={{ mb: 2 }}>
        Todos los municipios
      </Button>

      <Paper
        sx={{
          p: { xs: 2.5, sm: 4 }, borderRadius: 3, color: "#fff", mb: 3,
          background: "linear-gradient(120deg, #003d2e 0%, #009b77 60%, #00b4c8 100%)",
        }}
      >
        <Grid container spacing={3} sx={{ alignItems: "stretch" }}>
          <Grid size={{ xs: 12, md: 6 }} sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
            <Chip label={municipio.destacado} sx={{ alignSelf: "flex-start", bgcolor: "#ffc233", color: "#003d2e", fontWeight: 700 }} />
            <Typography variant="h3" component="h1" sx={{ fontWeight: 800, fontSize: { xs: "2rem", sm: "2.6rem" } }}>
              {municipio.nombre}
            </Typography>
            <Typography sx={{ opacity: 0.95, lineHeight: 1.7 }}>{municipio.resumen}</Typography>
            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
              {ORDEN_TIPOS.map((tipo) => (
                <Chip
                  key={tipo}
                  icon={<IconoTipo tipo={tipo} sx={{ color: "#fff !important" }} />}
                  label={textoConteo(conteo[tipo], tipo)}
                  sx={{ bgcolor: "rgba(255,255,255,0.18)", color: "#fff" }}
                />
              ))}
            </Box>
            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: "auto", pt: 1 }}>
              <Button
                component={Link}
                to={`/?municipio=${municipio.slug}`}
                variant="contained"
                startIcon={<Map />}
                sx={{ bgcolor: "#ffc233", color: "#003d2e", "&:hover": { bgcolor: "#ffb400" } }}
              >
                Ver en el mapa
              </Button>
              <Button
                component="a"
                href={`https://www.google.com/maps/dir/?api=1&destination=${municipio.coords.join(",")}`}
                target="_blank"
                rel="noopener noreferrer"
                variant="outlined"
                startIcon={<Directions />}
                sx={{ color: "#fff", borderColor: "rgba(255,255,255,0.7)" }}
              >
                Cómo llegar
              </Button>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }} sx={{ minHeight: 260 }}>
            <Box sx={{ height: "100%", minHeight: 260, borderRadius: 3, overflow: "hidden", border: "3px solid rgba(255,255,255,0.4)" }}>
              <MapaLugares lugares={lugares} centro={municipio} />
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {hayEjemplos && (
        <Alert severity="info" sx={{ mb: 2 }}>
          Los establecimientos marcados como “Ejemplo” son ficticios y sirven para mostrar cómo se verá la ficha.
        </Alert>
      )}

      <Tabs
        value={pestana}
        onChange={(_, valor) => setPestana(valor)}
        variant="scrollable"
        scrollButtons="auto"
        allowScrollButtonsMobile
        textColor="primary"
        indicatorColor="primary"
        sx={{ mb: 3, borderBottom: 1, borderColor: "divider" }}
      >
        {pestanas.map(({ id, label, icon }) => (
          <Tab key={id} value={id} label={label} icon={icon} iconPosition="start" sx={{ minHeight: 56 }} />
        ))}
      </Tabs>

      {ORDEN_TIPOS.includes(pestana) && (
        <GrillaLugares
          tipo={pestana}
          municipio={municipio}
          lugares={lugares.filter((l) => tipoDe(l) === pestana)}
        />
      )}

      {pestana === "PLANES" && (planes.length === 0 ? (
        <Vacio>Todavía no hay planes turísticos que pasen por {municipio.nombre}.</Vacio>
      ) : (
        <Grid container spacing={3}>
          {planes.map((plan) => (
            <Grid key={plan.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <TarjetaPlan plan={plan} />
            </Grid>
          ))}
        </Grid>
      ))}

      {pestana === "DISTANCIAS" && <TablaDistancias municipio={municipio} />}
    </div>
  );
};

export default MunicipioPage;
