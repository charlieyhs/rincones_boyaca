import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { MapFiltersContext } from "../context/MapFiltersContext";
import { listarMunicipios, obtenerMunicipio, todosLosLugares } from "../utils/lugares";
import { normalizarTexto } from "../utils/texto";

export function MapFiltersProvider({ children }) {
  // `/?municipio=otanche` abre el mapa filtrado (lo usa "Ver en el mapa" de la ficha del municipio).
  const [searchParams] = useSearchParams();
  const municipioInicial = obtenerMunicipio(searchParams.get("municipio"))?.slug ?? "";

  const [filtroCategoria, setFiltroCategoria] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filtroMunicipio, setFiltroMunicipio] = useState(municipioInicial);

  const sitiosFiltrados = useMemo(() => {
    let filtered = todosLosLugares;

    if (filtroMunicipio)
      filtered = filtered.filter((s) => s.municipio === filtroMunicipio);

    if (filtroCategoria?.length > 0)
      filtered = filtered.filter((s) => filtroCategoria.includes(s.categoria));

    const busqueda = normalizarTexto(searchTerm?.trim());
    if (busqueda)
      filtered = filtered.filter((s) =>
        normalizarTexto([s.nombre, s.descripcion, s.ubicacion].join(" "))
          .includes(busqueda)
      );

    return filtered;
  }, [filtroCategoria, searchTerm, filtroMunicipio]);

  const municipiosVisibles = useMemo(
    () => listarMunicipios().filter((m) => !filtroMunicipio || m.slug === filtroMunicipio),
    [filtroMunicipio],
  );

  const aplicarFiltros = (filtros) => {
    setSearchTerm(filtros.textoBusqueda);
    setFiltroCategoria(filtros.categorias);
    setFiltroMunicipio(filtros.municipio ?? "");
  };
  const limpiarFiltros = () => {
    setSearchTerm(null);
    setFiltroCategoria(null);
    setFiltroMunicipio("");
  }
  const value = useMemo(() => ({
    sitiosFiltrados,
    municipiosVisibles,
    filtroMunicipio,
    aplicarFiltros,
    limpiarFiltros,
  }), [sitiosFiltrados, municipiosVisibles, filtroMunicipio]);

  return (
    <MapFiltersContext.Provider
      value={value}
    >
      {children}
    </MapFiltersContext.Provider>
  );
}
