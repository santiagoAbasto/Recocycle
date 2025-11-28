import { useEffect, useState, useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import axios from "axios";
import Swal from "sweetalert2";
import RecolectorLayout from "@/Layouts/RecolectorLayout";
import "leaflet/dist/leaflet.css";
import "animate.css";

// ===== ÍCONOS PERSONALIZADOS =====
const iconRecolector = new L.Icon({
  iconUrl: "/images/recolector-icon.png",
  iconSize: [38, 38],
});
const iconPunto = new L.Icon({
  iconUrl: "/images/punto-reciclaje.png",
  iconSize: [32, 32],
});
const iconCompletado = new L.Icon({
  iconUrl: "/images/punto-completado.png",
  iconSize: [32, 32],
});
const iconEnCamino = new L.Icon({
  iconUrl: "/images/punto-en-camino.png",
  iconSize: [32, 32],
});

// ===== Hook para centrar mapa =====
function SetViewToCurrent({ coords }) {
  const map = useMap();
  useEffect(() => {
    if (coords) map.setView([coords.lat, coords.lng], 13);
  }, [coords]);
  return null;
}

/**
 * 🧭 BOTONES DE ACCIÓN POR ESTADO
 */
function AccionesRecolector({ punto, onActualizar }) {
  const postAccion = async (ruta, mensajeExito) => {
    try {
      await axios.post(route(ruta, punto.id));
      Swal.fire({
        icon: "success",
        title: mensajeExito,
        timer: 1400,
        showConfirmButton: false,
      });
      onActualizar();
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: err?.response?.data?.message || "Ocurrió un error inesperado.",
      });
    }
  };

  // ✅ Mostrar botón si el punto está pendiente y sin recolector
  const puedeEnviarSolicitud =
    punto.estado === "pendiente" &&
    (punto.recolector_id === null || punto.recolector_id === undefined);

  const solicitarRecoleccion = async () => {
    try {
      if (!Array.isArray(punto.reciclaje?.registros) || punto.reciclaje.registros.length === 0) {
        Swal.fire("Sin horarios", "El usuario no definió horarios disponibles.", "info");
        return;
      }

      const opciones = punto.reciclaje.registros.map((r, idx) => ({
        id: idx,
        texto: `${r.fecha} — ${r.hora_desde} a ${r.hora_hasta}`,
        ...r,
      }));

      const { value: seleccion } = await Swal.fire({
        title: "Seleccioná un horario disponible",
        input: "select",
        inputOptions: opciones.reduce((acc, op) => {
          acc[op.id] = op.texto;
          return acc;
        }, {}),
        inputPlaceholder: "Elegí fecha y hora",
        showCancelButton: true,
        confirmButtonText: "Enviar solicitud",
        cancelButtonText: "Cancelar",
        confirmButtonColor: "#198754",
      });

      if (seleccion === undefined) return;

      const elegido = opciones.find((o) => o.id === parseInt(seleccion));

      Swal.fire({
        title: "Enviando solicitud...",
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading(),
      });

      await axios.post(route("recolector.puntos.solicitar", punto.id), {
        fecha: elegido.fecha,
        hora_desde: elegido.hora_desde,
        hora_hasta: elegido.hora_hasta,
      });

      Swal.close();
      Swal.fire({
        icon: "success",
        title: "Solicitud enviada ✅",
        text: "Esperá la confirmación del usuario.",
        timer: 1600,
        showConfirmButton: false,
      });

      onActualizar();
    } catch (error) {
      console.error(error);
      Swal.close();
      Swal.fire(
        "Error",
        error?.response?.data?.message ||
        "Ocurrió un error al enviar la solicitud.",
        "error"
      );
    }
  };

  return (
    <div className="mt-2">
      {puedeEnviarSolicitud && (
        <button
          className="btn btn-sm btn-success w-100"
          onClick={solicitarRecoleccion}
        >
          📅 Enviar solicitud
        </button>
      )}

      {punto.estado === "asignado" && (
        <button
          className="btn btn-sm btn-primary w-100 mb-1"
          onClick={() =>
            postAccion("recolector.puntos.enCamino", "🚗 Marcado en camino")
          }
        >
          🚗 Marcar en camino
        </button>
      )}

      {punto.estado === "en_camino" && (
        <button
          className="btn btn-sm btn-success w-100"
          onClick={() =>
            postAccion("recolector.puntos.completar", "✅ Recolección completada")
          }
        >
          ✅ Completar recolección
        </button>
      )}

      {punto.estado === "completado" && (
        <p className="text-muted small text-center mt-2">
          📸 Recolección completada
        </p>
      )}
    </div>
  );
}

/**
 * 🌍 COMPONENTE PRINCIPAL
 */
export default function MapaRecolector({ auth, categorias = [] }) {
  const [puntos, setPuntos] = useState([]);
  const [coords, setCoords] = useState(null);
  const [loading, setLoading] = useState(true);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("");

  const obtenerUbicacion = () => {
    if (!navigator.geolocation) {
      Swal.fire("⚠️ Error", "Tu navegador no soporta geolocalización.", "error");
      return;
    }

    Swal.fire({
      title: "Obteniendo ubicación...",
      text: "Por favor, permite el acceso a tu ubicación.",
      allowOutsideClick: false,
      didOpen: () => Swal.showLoading(),
    });

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLoading(false);
        Swal.close();
        Swal.fire({
          icon: "success",
          title: "Ubicación actualizada ✅",
          timer: 1300,
          showConfirmButton: false,
        });
      },
      (err) => {
        Swal.close();
        console.error(err);
        setLoading(false);
        Swal.fire("Error", "No se pudo obtener tu ubicación.", "error");
      }
    );
  };

  const fetchPuntos = async () => {
    try {
      const { data } = await axios.get(route("recolector.puntos"));
      setPuntos(Array.isArray(data) ? data : []);
      setLoading(false);
    } catch (error) {
      console.error("Error cargando puntos:", error);
      setLoading(false);
    }
  };

  const limpiarPendientes = async () => {
    try {
      await axios.post(route("recolector.puntos.limpiarPendientes"));
    } catch (error) {
      console.warn("No se pudieron limpiar pendientes:", error);
    }
  };

  useEffect(() => {
    const inicializar = async () => {
      await limpiarPendientes();
      await fetchPuntos();
    };
    inicializar();
  }, []);

  const iconoPorEstado = (estado) => {
    switch (estado) {
      case "completado":
        return iconCompletado;
      case "en_camino":
        return iconEnCamino;
      default:
        return iconPunto;
    }
  };

  // 🔍 Filtrado de puntos según categoría seleccionada
  const puntosFiltrados = useMemo(() => {
    if (!categoriaSeleccionada) return puntos;
    return puntos.filter(
      (p) => p.reciclaje?.categoria_id === Number(categoriaSeleccionada)
    );
  }, [categoriaSeleccionada, puntos]);

  return (
    <RecolectorLayout title="Mapa de Recolección" auth={auth}>
      <div className="container py-4 text-center animate__animated animate__fadeIn">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="fw-bold text-success mb-0">
            🌍 Mapa de puntos de recolección
          </h2>
          <button onClick={obtenerUbicacion} className="btn btn-success shadow-sm">
            📍 Usar mi ubicación
          </button>
        </div>

        {/* 🔽 Filtro por categoría */}
        <div className="mb-3">
          <label className="form-label fw-semibold text-success">
            Filtrar por categoría
          </label>
          <select
            className="form-select border-success shadow-sm"
            value={categoriaSeleccionada}
            onChange={(e) => setCategoriaSeleccionada(e.target.value)}
          >
            <option value="">Todas las categorías</option>
            {categorias.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.nombre}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <div
            className="d-flex flex-column align-items-center justify-content-center"
            style={{ height: "70vh" }}
          >
            <div
              className="spinner-border text-success mb-3"
              role="status"
              style={{ width: "3rem", height: "3rem" }}
            ></div>
            <p className="text-muted">Cargando mapa...</p>
          </div>
        ) : (
          <div
            id="map"
            style={{
              height: "75vh",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 0 10px rgba(0,0,0,0.1)",
            }}
          >
            <MapContainer
              center={coords || [-17.3895, -66.1568]}
              zoom={13}
              scrollWheelZoom
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {/* 📍 Posición del recolector */}
              {coords && (
                <Marker position={[coords.lat, coords.lng]} icon={iconRecolector}>
                  <Popup>📍 Tu ubicación actual</Popup>
                </Marker>
              )}

              {/* ♻️ Puntos filtrados */}
              {puntosFiltrados.map((p, i) => (
                <Marker
                  key={i}
                  position={[p.latitud, p.longitud]}
                  icon={iconoPorEstado(p.estado)}
                >
                  <Popup>
                    <div className="text-start">
                      <h6 className="fw-bold text-success mb-1">
                        {p.usuario?.nombres || "Usuario"}
                      </h6>
                      <p className="mb-1">
                        <strong>Material:</strong> {p.material} <br />
                        <strong>Fecha:</strong> {p.fecha_disponible} <br />
                        <strong>Horario:</strong> {p.hora_desde} - {p.hora_hasta} <br />
                        <strong>Estado:</strong>{" "}
                        <span className="badge bg-secondary">{p.estado}</span>
                      </p>
                      {p.descripcion && (
                        <p className="text-muted small mb-2">“{p.descripcion}”</p>
                      )}
                      {p.reciclaje?.categoria_id && (
                        <span className="badge bg-success">
                          🏷️ Categoría #{p.reciclaje.categoria_id}
                        </span>
                      )}
                      <AccionesRecolector punto={p} onActualizar={fetchPuntos} />
                    </div>
                  </Popup>
                </Marker>
              ))}

              <SetViewToCurrent coords={coords} />
            </MapContainer>
          </div>
        )}
      </div>
    </RecolectorLayout>
  );
}
