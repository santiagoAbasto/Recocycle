import { router, Link } from "@inertiajs/react";
import AppLayout from "@/Layouts/AppLayout";
import { useEffect, useMemo, useState } from "react";
import "animate.css";

export default function RankingIndex({
  auth,
  // desde el controlador nuevo:
  items = null,        // paginator { data, links, from, total, ... }
  tipo = "recolectores",
  filters = { q: "", per_page: 20 },
  // retro-compatibilidad (si alguna vez mandás un arreglo plano)
  usuarios = [],
}) {
  // Normalizamos la fuente de datos: si hay paginator, usamos data; si no, usamos usuarios[]
  const rows = useMemo(() => {
    if (items?.data) return items.data;
    return Array.isArray(usuarios) ? usuarios : [];
  }, [items, usuarios]);

  const [q, setQ] = useState(filters?.q || "");
  const [perPage, setPerPage] = useState(filters?.per_page || 20);
  const [tab, setTab] = useState(tipo || "recolectores");

  // Dark mode watcher
  const [darkMode, setDarkMode] = useState(
    document.body.getAttribute("data-theme") === "dark"
  );
  useEffect(() => {
    const observer = new MutationObserver(() =>
      setDarkMode(document.body.getAttribute("data-theme") === "dark")
    );
    observer.observe(document.body, { attributes: true });
    return () => observer.disconnect();
  }, []);

  // Colores dinámicos
  const textColor = darkMode ? "#eaeaea" : "#222";
  const secondaryText = darkMode ? "#bfbfbf" : "#555";
  const bgCard = darkMode ? "#181818" : "#ffffff";
  const tableHeaderBg = darkMode ? "#202020" : "#e9f5ff";
  const tableHeaderColor = darkMode ? "#e0e0e0" : "#003366";
  const cardHeaderBg = darkMode
    ? "linear-gradient(90deg, #0d0d0d 0%, #1e1e1e 100%)"
    : "linear-gradient(90deg, #0066ff 0%, #00d4a1 100%)";

  const getMedalla = (index) => {
    if (index === 0) return "🥇";
    if (index === 1) return "🥈";
    if (index === 2) return "🥉";
    return "⭐";
  };

  // Navegación con filtros
  const go = (params = {}) => {
    router.get(route("admin.ranking.index"), {
      tipo: tab,
      q,
      per_page: perPage,
      ...params,
    }, { preserveScroll: true, preserveState: true });
  };

  const changeTab = (next) => {
    setTab(next);
    go({ tipo: next });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    go();
  };

  const onPerPage = (n) => {
    setPerPage(n);
    go({ per_page: n });
  };

  return (
    <AppLayout title={`Ranking de ${tab === "usuarios" ? "Usuarios" : "Recolectores"}`} auth={auth}>
      <div className="container py-4 animate__animated animate__fadeIn">
        {/* ======= ENCABEZADO ======= */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-4">
          <h2
            className="fw-bold text-center w-100 mb-3 mb-md-0"
            style={{ color: darkMode ? "#4dd2a1" : "#198754" }}
          >
            🏆 Top {tab === "usuarios" ? "Usuarios" : "Recolectores"} por reputación
          </h2>

          <Link
            href={route("admin.dashboard")}
            className={`btn rounded-pill fw-semibold d-flex align-items-center gap-2 shadow-sm ${darkMode
                ? "btn-outline-light text-light border-secondary"
                : "btn-outline-primary"
              }`}
          >
            <i className="bi bi-arrow-left-circle"></i> Volver al panel
          </Link>
        </div>

        {/* ======= TABS ======= */}
        <div className="btn-group mb-3">
          <button
            className={`btn btn-sm ${tab === "recolectores" ? "btn-success" : "btn-outline-success"}`}
            onClick={() => changeTab("recolectores")}
          >
            Recolectores
          </button>
          <button
            className={`btn btn-sm ${tab === "usuarios" ? "btn-success" : "btn-outline-success"}`}
            onClick={() => changeTab("usuarios")}
          >
            Usuarios
          </button>
        </div>

        {/* ======= FILTROS ======= */}
        <form className="row g-2 align-items-end mb-3" onSubmit={onSubmit}>
          <div className="col-12 col-md-6">
            <label className="form-label fw-semibold">Buscar por nombre o apellido</label>
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Ej: María / Pérez"
              className="form-control"
            />
          </div>
          <div className="col-6 col-md-3">
            <label className="form-label fw-semibold">Items por página</label>
            <select
              className="form-select"
              value={perPage}
              onChange={(e) => onPerPage(parseInt(e.target.value, 10))}
            >
              {[10, 20, 50, 100].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
          <div className="col-6 col-md-3">
            <button className="btn btn-success w-100">Aplicar filtros</button>
          </div>
        </form>

        {/* ======= TABLA ======= */}
        <div
          className="card border-0 shadow-lg rounded-4 overflow-hidden"
          style={{
            background: bgCard,
            color: textColor,
            transition: "all 0.3s ease",
          }}
        >
          <div
            className="card-header fw-semibold py-3"
            style={{
              background: cardHeaderBg,
              color: "#fff",
              borderBottom: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <i className="bi bi-trophy-fill me-2"></i> Ranking de {tab === "usuarios" ? "Usuarios" : "Recolectores"}
          </div>

          <div className="table-responsive">
            <table
              className="table table-hover align-middle mb-0 text-center"
              style={{
                color: textColor,
                borderColor: darkMode
                  ? "rgba(255,255,255,0.05)"
                  : "rgba(0,0,0,0.05)",
              }}
            >
              <thead
                style={{
                  backgroundColor: tableHeaderBg,
                  color: tableHeaderColor,
                  fontWeight: 600,
                }}
              >
                <tr>
                  <th style={{ width: 60 }}>#</th>
                  <th>Medalla</th>
                  <th>Nombre</th>
                  <th className="d-none d-md-table-cell">Email</th>
                  <th>♻️ Puntaje</th>
                  <th>⭐ Promedio</th>
                </tr>
              </thead>

              <tbody>
                {rows.length > 0 ? (
                  rows.map((u, i) => (
                    <tr
                      key={u.id}
                      className={`border-bottom ${darkMode
                          ? "border-secondary-subtle"
                          : "border-light-subtle"
                        }`}
                    >
                      <td className="fw-bold">
                        {(items?.from || 1) + i}
                      </td>
                      <td
                        style={{
                          fontSize: "1.5rem",
                          filter:
                            i === 0
                              ? "drop-shadow(0 0 4px gold)"
                              : "drop-shadow(0 0 3px rgba(0,0,0,0.2))",
                        }}
                      >
                        {getMedalla(i)}
                      </td>
                      <td className="fw-semibold">
                        {u.nombres} {u.apellidos}
                        <div className="small text-uppercase text-muted">
                          {u.role}
                        </div>
                      </td>
                      <td
                        className="d-none d-md-table-cell"
                        style={{ color: secondaryText }}
                      >
                        {u.email || "—"}
                      </td>
                      <td
                        className="fw-bold"
                        style={{ color: darkMode ? "#4dd2a1" : "#198754" }}
                      >
                        {u.puntaje ?? 0}
                      </td>
                      <td>
                        <span
                          className="badge bg-warning text-dark shadow-sm"
                          style={{
                            fontSize: "0.9rem",
                            padding: "0.4em 0.7em",
                            borderRadius: "10px",
                          }}
                        >
                          ⭐ {parseFloat(u.rating_promedio || 0).toFixed(2)}
                        </span>
                        {/* Barra de % (si querés visual extra) */}
                        <div className="progress mt-1" style={{ height: 6 }}>
                          <div
                            className="progress-bar bg-warning"
                            role="progressbar"
                            style={{
                              width: `${Math.round(
                                ((u.rating_promedio || 0) / 5) * 100
                              )}%`,
                            }}
                          />
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="text-center py-4 fst-italic"
                      style={{ color: secondaryText }}
                    >
                      No hay registros aún.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* ======= PAGINACIÓN ======= */}
        {items?.links?.length ? (
          <div className="d-flex justify-content-between align-items-center mt-3">
            <div className="text-muted small">{items?.total || 0} resultado(s)</div>
            <div className="btn-group">
              {items.links.map((l, i) => (
                <button
                  key={i}
                  className={`btn btn-sm ${l.active ? "btn-success" : "btn-outline-success"}`}
                  disabled={!l.url}
                  onClick={() => l.url && router.visit(l.url, { preserveScroll: true, preserveState: true })}
                  dangerouslySetInnerHTML={{ __html: l.label }}
                />
              ))}
            </div>
          </div>
        ) : null}

        {/* ====== ESTILOS DARK MODE ====== */}
        <style>{`
          body[data-theme="dark"] .table { color: #e6e6e6; }
          body[data-theme="dark"] .table-light { background: #1b1b1b; color: #b5b5b5; }
          body[data-theme="dark"] .progress { background: #333; }
        `}</style>
      </div>
    </AppLayout>
  );
}
