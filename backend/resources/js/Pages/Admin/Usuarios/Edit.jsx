import { useForm, Link } from "@inertiajs/react";
import Swal from "sweetalert2";
import { useEffect, useState } from "react";
import AppLayout from "@/Layouts/AppLayout";
import "animate.css";

export default function Edit({ auth, usuario }) {
  const { data, setData, put, processing, errors } = useForm({
    nombres: usuario.nombres || "",
    apellidos: usuario.apellidos || "",
    email: usuario.email || "",
    role: usuario.role || "usuario",
    estado: usuario.estado || "activo",
    password: "",
  });

  const [darkMode, setDarkMode] = useState(
    document.body.getAttribute("data-theme") === "dark"
  );

  // Detectar cambios globales del modo oscuro
  useEffect(() => {
    const observer = new MutationObserver(() =>
      setDarkMode(document.body.getAttribute("data-theme") === "dark")
    );
    observer.observe(document.body, { attributes: true });
    return () => observer.disconnect();
  }, []);

  // Guardar cambios
  const handleSubmit = (e) => {
    e.preventDefault();
    Swal.fire({
      title: "¿Guardar cambios?",
      text: "Los datos del usuario serán actualizados.",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#00c896",
      cancelButtonColor: "#d33",
      confirmButtonText: "Sí, guardar",
      cancelButtonText: "Cancelar",
    }).then((result) => {
      if (result.isConfirmed) {
        put(route("admin.usuarios.update", usuario.id), {
          onSuccess: () =>
            Swal.fire("✅ Éxito", "Usuario actualizado correctamente.", "success"),
          onError: () =>
            Swal.fire("❌ Error", "No se pudo actualizar el usuario.", "error"),
        });
      }
    });
  };

  return (
    <AppLayout title="Editar Usuario" auth={auth}>
      <div className="container py-4 animate__animated animate__fadeIn">
        {/* ENCABEZADO */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-4">
          <div>
            <h2
              className="fw-bold mb-1"
              style={{ color: darkMode ? "#4dd2a1" : "#007bff" }}
            >
              ✏️ Editar Usuario
            </h2>
            <p className="mb-0 text-muted">
              Modifica la información del usuario seleccionado.
            </p>
          </div>

          <Link
            href={route("admin.usuarios.index")}
            className="btn btn-outline-secondary rounded-pill shadow-sm fw-semibold d-flex align-items-center gap-2 mt-3 mt-md-0"
          >
            <i className="bi bi-arrow-left-circle"></i> Volver al listado
          </Link>
        </div>

        {/* FORMULARIO */}
        <div
          className="card border-0 shadow-lg rounded-4 p-4"
          style={{
            background: darkMode ? "#181818" : "#ffffff",
            color: darkMode ? "#eaeaea" : "#222",
          }}
        >
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label fw-semibold">Nombres</label>
                <input
                  type="text"
                  className={`form-control ${
                    errors.nombres ? "is-invalid" : ""
                  }`}
                  value={data.nombres}
                  onChange={(e) => setData("nombres", e.target.value)}
                  placeholder="Ej: Santiago"
                />
                {errors.nombres && (
                  <div className="invalid-feedback">{errors.nombres}</div>
                )}
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Apellidos</label>
                <input
                  type="text"
                  className={`form-control ${
                    errors.apellidos ? "is-invalid" : ""
                  }`}
                  value={data.apellidos}
                  onChange={(e) => setData("apellidos", e.target.value)}
                  placeholder="Ej: Abasto Ortega"
                />
                {errors.apellidos && (
                  <div className="invalid-feedback">{errors.apellidos}</div>
                )}
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Correo electrónico</label>
                <input
                  type="email"
                  className={`form-control ${errors.email ? "is-invalid" : ""}`}
                  value={data.email}
                  onChange={(e) => setData("email", e.target.value)}
                  placeholder="usuario@ejemplo.com"
                />
                {errors.email && (
                  <div className="invalid-feedback">{errors.email}</div>
                )}
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Nueva contraseña (opcional)</label>
                <input
                  type="password"
                  className={`form-control ${
                    errors.password ? "is-invalid" : ""
                  }`}
                  value={data.password}
                  onChange={(e) => setData("password", e.target.value)}
                  placeholder="Dejar vacío para mantener la actual"
                />
                {errors.password && (
                  <div className="invalid-feedback">{errors.password}</div>
                )}
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Rol del usuario</label>
                <select
                  className={`form-select ${errors.role ? "is-invalid" : ""}`}
                  value={data.role}
                  onChange={(e) => setData("role", e.target.value)}
                >
                  <option value="admin">Administrador 👑</option>
                  <option value="recolector">Recolector 🚛</option>
                  <option value="usuario">Usuario 🌱</option>
                </select>
                {errors.role && (
                  <div className="invalid-feedback">{errors.role}</div>
                )}
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Estado</label>
                <select
                  className={`form-select ${errors.estado ? "is-invalid" : ""}`}
                  value={data.estado}
                  onChange={(e) => setData("estado", e.target.value)}
                >
                  <option value="activo">Activo ✅</option>
                  <option value="inactivo">Inactivo ❌</option>
                  <option value="pendiente">Pendiente ⏳</option>
                </select>
                {errors.estado && (
                  <div className="invalid-feedback">{errors.estado}</div>
                )}
              </div>
            </div>

            <div className="d-flex justify-content-end mt-4">
              <button
                type="submit"
                disabled={processing}
                className="btn btn-success rounded-pill shadow-sm fw-semibold d-flex align-items-center gap-2"
                style={{
                  background:
                    "linear-gradient(90deg, #00c896 0%, #00d4a1 100%)",
                }}
              >
                <i className="bi bi-save2"></i> Guardar cambios
              </button>
            </div>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}
