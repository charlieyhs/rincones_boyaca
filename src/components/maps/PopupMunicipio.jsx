import { Link } from "react-router";
import IconoTipo from "../lugares/IconoTipo";
import { ORDEN_TIPOS, TIPOS, contarPorTipo, lugaresDeMunicipio, textoConteo } from "../../utils/lugares";
import styles from "./mapa.module.css";

/** Resumen de un municipio en el mapa, con acceso a su ficha. */
const PopupMunicipio = ({ municipio }) => {
  const conteo = contarPorTipo(lugaresDeMunicipio(municipio.slug));

  return (
    <div style={{ padding: 14, minWidth: 230 }}>
      <small style={{ color: "#00694f", fontWeight: 700 }}>{municipio.destacado}</small>
      <h3 className={styles.popupTitle} style={{ margin: "2px 0 6px" }}>{municipio.nombre}</h3>
      <p style={{ margin: "0 0 10px", fontSize: 13 }}>{municipio.resumen}</p>
      <ul style={{ listStyle: "none", padding: 0, margin: "0 0 12px", display: "grid", gap: 4 }}>
        {ORDEN_TIPOS.map((tipo) => (
          <li key={tipo} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}>
            <IconoTipo tipo={tipo} sx={{ fontSize: 16, color: TIPOS[tipo].color }} />
            {textoConteo(conteo[tipo], tipo)}
          </li>
        ))}
      </ul>
      <Link to={`/municipios/${municipio.slug}`} className={styles.popup_button} style={{ display: "block", textAlign: "center", textDecoration: "none" }}>
        Ver ficha del municipio →
      </Link>
    </div>
  );
};

export default PopupMunicipio;
