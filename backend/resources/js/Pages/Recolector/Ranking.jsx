import RecolectorLayout from "@/Layouts/RecolectorLayout";
import { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function Ranking({ auth }) {
  const [recolectores, setRecolectores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("recolectorTheme") === "dark"
  );

  useEffect(() => {
    axios
      .get(route("recolector.ranking.data"))
      .then((res) => {
        setRecolectores(res.data.recolectores || []);
      })
      .catch((err) => {
        console.error("Error cargando ranking:", err);
      })
      .finally(() => setLoading(false));
  }, []);

  // Escucha cambios del modo oscuro desde localStorage (reactivo)
  useEffect(() => {
    const listener = () => {
      setDarkMode(localStorage.getItem("recolectorTheme") === "dark");
    };
    window.addEventListener("storage", listener);
    return () => window.removeEventListener("storage", listener);
  }, []);

  return (
    <RecolectorLayout title="Ranking de Recolectores" auth={auth}>
      <div className={`container py-4 ${darkMode ? "text-light" : "text-dark"}`}>
        <h1 className="fw-bold text-success mb-3 text-center">
          🏆 Ranking de Recolectores Recocycle
        </h1>
        <p className="text-center text-muted mb-5">
          Clasificación actual entre todos los recolectores activos según puntaje y desempeño.
        </p>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-success" role="status"></div>
            <p className="mt-3 text-muted">Cargando ranking...</p>
          </div>
        ) : recolectores.length === 0 ? (
          <div
            className={`alert text-center shadow-sm ${darkMode ? "alert-secondary" : "alert-warning"
              }`}
          >
            No hay recolectores registrados aún.
          </div>
        ) : (
          <div
            className={`table-responsive shadow rounded ${darkMode ? "bg-dark text-light" : "bg-white"
              }`}
          >
            <table
              className={`table align-middle mb-0 ${darkMode ? "table-dark table-striped" : "table-hover"
                }`}
            >
              <thead
                className="text-white"
                style={{
                  background: "linear-gradient(90deg, #00b4ff, #0078ff)",
                }}
              >
                <tr>
                  <th className="text-center">Posición</th>
                  <th>Recolector</th>
                  <th className="text-center">Puntaje</th>
                  <th className="text-center">Nivel</th>
                  <th className="text-center">Recolecciones</th>
                </tr>
              </thead>
              <tbody>
                {recolectores
                  .sort((a, b) => b.puntaje - a.puntaje)
                  .map((reco, index) => (
                    <tr
                      key={reco.id}
                      className={
                        reco.id === auth.user.id
                          ? darkMode
                            ? "table-success border-success border-2"
                            : "table-light border-success border-2"
                          : ""
                      }
                    >
                      <td className="text-center fw-bold">
                        {index + 1 === 1 ? (
                          <span className="text-warning fs-5">🥇</span>
                        ) : index + 1 === 2 ? (
                          <span className="text-secondary fs-5">🥈</span>
                        ) : index + 1 === 3 ? (
                          <span className="text-warning fs-5">🥉</span>
                        ) : (
                          <span className="text-muted">{index + 1}</span>
                        )}
                      </td>

                      <td>
                        <div className="d-flex align-items-center gap-3">
                          <img
                            src={reco.foto_url || "/images/default-recolector.png"}
                            alt={reco.nombres}
                            className="rounded-circle shadow-sm"
                            style={{
                              height: "50px",
                              width: "50px",
                              objectFit: "cover",
                              border:
                                reco.id === auth.user.id
                                  ? "2px solid #28a745"
                                  : "1px solid #ccc",
                            }}
                          />
                          <div>
                            <h6 className="mb-0 fw-semibold">
                              {reco.nombres} {reco.apellidos}
                            </h6>
                            <small className="text-muted">
                              {reco.email || "sin correo"}
                            </small>
                          </div>
                        </div>
                      </td>

                      <td
                        className={`text-center fw-bold ${darkMode ? "text-info" : "text-success"
                          }`}
                      >
                        {reco.puntaje ?? 0}
                      </td>

                      <td className="text-center">
                        {reco.puntaje >= 200 ? (
                          <span className="badge bg-success">Experto 🌱</span>
                        ) : reco.puntaje >= 100 ? (
                          <span className="badge bg-primary">Intermedio ♻️</span>
                        ) : (
                          <span className="badge bg-secondary">Nuevo 🍃</span>
                        )}
                      </td>

                      <td className="text-center text-muted">
                        {reco.recolecciones || 0}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </RecolectorLayout>
  );
}
