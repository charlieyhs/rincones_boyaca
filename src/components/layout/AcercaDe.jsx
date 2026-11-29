import { useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";

const FUNCIONES = [
  {
    titulo: "Explorar mapa",
    texto: "Encuentra sitios turísticos de Boyacá en un mapa interactivo y filtra por lo que te interesa.",
  },
  {
    titulo: "Información de cada sitio",
    texto: "Consulta la descripción de cada lugar y cómo llegar desde donde estás.",
  },
  {
    titulo: "Planes turísticos",
    texto: "Revisa recorridos armados con varios sitios para aprovechar mejor tu visita.",
  },
];

/** Botón del header que abre un diálogo explicando para qué sirve la página. */
const AcercaDe = () => {
  const [abierto, setAbierto] = useState(false);
  const cerrar = () => setAbierto(false);

  return (
    <>
      <button
        type="button"
        className="app-nav-boton"
        onClick={() => setAbierto(true)}
        aria-haspopup="dialog"
      >
        ¿Qué es esto?
      </button>

      <Dialog open={abierto} onClose={cerrar} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>
          ¿Para qué sirve Occimaps?
        </DialogTitle>
        <DialogContent>
          <p className="acerca-de-intro">
            Es una guía para descubrir los paisajes y rincones turísticos de
            Boyacá, Colombia, y planear tu visita.
          </p>
          <ul className="acerca-de-lista">
            {FUNCIONES.map(({ titulo, texto }) => (
              <li key={titulo}>
                <strong>{titulo}:</strong> {texto}
              </li>
            ))}
          </ul>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button variant="contained" onClick={cerrar}>
            Entendido
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default AcercaDe;
