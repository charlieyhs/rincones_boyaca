import { useEffect } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router";
import Mapa from "./components/maps/Mapa"
import PlanesPage from "./pages/PlanesPage";
import PlanDetallePage from "./pages/PlanDetallePage";
import SitioDetallePage from "./pages/SitioDetallePage";
import MunicipiosPage from "./pages/MunicipiosPage";
import MunicipioPage from "./pages/MunicipioPage";
import NoEncontradoPage from "./pages/NoEncontradoPage";
import Footer from "./components/layout/Footer";
import AcercaDe from "./components/layout/AcercaDe";
import './app.css'

/** Al cambiar de página, vuelve al inicio del scroll. */
function ScrollArriba() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <div className="app">
      <ScrollArriba />
      <header className="app-header">
        <Link to="/" className="app-header-titulo">Occimaps</Link>
        <p className="app-header-subtitulo">
          Descubre los rincones del occidente de Boyacá
        </p>
        <nav className="app-nav" aria-label="Secciones">
          <NavLink to="/" end>Explorar mapa</NavLink>
          <NavLink to="/municipios">Municipios</NavLink>
          <NavLink to="/planes">Planes turísticos</NavLink>
          <AcercaDe />
        </nav>
      </header>

      <main className="app-content">
        <Routes>
          <Route path="/" element={<Mapa />} />
          <Route path="/planes" element={<PlanesPage />} />
          <Route path="/planes/:slug" element={<PlanDetallePage />} />
          <Route path="/sitios/:id" element={<SitioDetallePage />} />
          <Route path="/municipios" element={<MunicipiosPage />} />
          <Route path="/municipios/:slug" element={<MunicipioPage />} />
          <Route path="*" element={<NoEncontradoPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
