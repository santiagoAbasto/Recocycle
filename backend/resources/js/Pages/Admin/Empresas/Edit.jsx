import { useForm, Link } from "@inertiajs/react";
import Swal from "sweetalert2";
import { useEffect, useState } from "react";
import AppLayout from "@/Layouts/AppLayout";
import "animate.css";

export default function EmpresaEdit({ auth, empresa }) {
    const { data, setData, put, progress } = useForm({
        nombre: empresa.nombre || "",
        correo: empresa.correo || "",
        contacto: empresa.contacto || "",
        logo: null,
        categorias: (() => {
            try {
                return Array.isArray(empresa.categorias)
                    ? empresa.categorias
                    : JSON.parse(empresa.categorias);
            } catch {
                return empresa.categorias
                    ? empresa.categorias.split(",").map((c) => c.trim())
                    : [];
            }
        })(),
        activo: empresa.activo ? true : false,
    });

    const [preview, setPreview] = useState(
        empresa.logo ? `/storage/${empresa.logo}` : null
    );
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

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route("admin.empresas.update", empresa.id), {
            onSuccess: () =>
                Swal.fire("Actualizado", "La empresa fue actualizada correctamente.", "success"),
            onError: () =>
                Swal.fire("Error", "Ocurrió un problema al actualizar la empresa.", "error"),
        });
    };

    const handleCheckbox = (cat) => {
        setData(
            "categorias",
            data.categorias.includes(cat)
                ? data.categorias.filter((c) => c !== cat)
                : [...data.categorias, cat]
        );
    };

    const handleLogoChange = (e) => {
        const file = e.target.files[0];
        setData("logo", file);
        if (file) setPreview(URL.createObjectURL(file));
    };

    // 🎨 Colores según modo
    const textColor = darkMode ? "#eaeaea" : "#222";
    const secondaryText = darkMode ? "#bfbfbf" : "#555";
    const bgCard = darkMode ? "#181818" : "#ffffff";
    const bgInput = darkMode ? "#222" : "#fff";
    const borderColor = darkMode ? "#333" : "#ddd";

    return (
        <AppLayout title="Editar Empresa" auth={auth}>
            <div className="container py-4 animate__animated animate__fadeIn">
                {/* ======= ENCABEZADO ======= */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h2
                        className="fw-bold mb-0"
                        style={{ color: darkMode ? "#4dd2a1" : "#007bff" }}
                    >
                        ✏️ Editar Empresa
                    </h2>
                    <Link
                        href={route("admin.empresas.index")}
                        className={`btn rounded-pill shadow-sm ${darkMode
                                ? "btn-outline-light text-light border-secondary"
                                : "btn-outline-secondary"
                            }`}
                    >
                        <i className="bi bi-arrow-left-circle me-2"></i> Volver al listado
                    </Link>
                </div>

                {/* ======= FORMULARIO ======= */}
                <div
                    className="card border-0 shadow-lg rounded-4 p-4"
                    style={{
                        background: bgCard,
                        color: textColor,
                        transition: "all 0.3s ease",
                    }}
                >
                    <form onSubmit={handleSubmit}>
                        <div className="row g-3">
                            {/* Nombre */}
                            <div className="col-md-6">
                                <label className="fw-semibold mb-1">Nombre de la empresa</label>
                                <input
                                    type="text"
                                    className="form-control shadow-sm rounded-pill"
                                    style={{
                                        backgroundColor: bgInput,
                                        color: textColor,
                                        borderColor,
                                    }}
                                    value={data.nombre}
                                    onChange={(e) => setData("nombre", e.target.value)}
                                />
                            </div>

                            {/* Contacto */}
                            <div className="col-md-6">
                                <label className="fw-semibold mb-1">Número de contacto</label>
                                <input
                                    type="text"
                                    className="form-control shadow-sm rounded-pill"
                                    style={{
                                        backgroundColor: bgInput,
                                        color: textColor,
                                        borderColor,
                                    }}
                                    value={data.contacto}
                                    onChange={(e) => setData("contacto", e.target.value)}
                                />
                            </div>

                            {/* Correo */}
                            <div className="col-md-6">
                                <label className="fw-semibold mb-1">Correo electrónico</label>
                                <input
                                    type="email"
                                    className="form-control shadow-sm rounded-pill"
                                    style={{
                                        backgroundColor: bgInput,
                                        color: textColor,
                                        borderColor,
                                    }}
                                    value={data.correo}
                                    onChange={(e) => setData("correo", e.target.value)}
                                />
                            </div>

                            {/* Logo actual */}
                            <div className="col-md-6">
                                <label className="fw-semibold mb-1">Logo actual</label>
                                <div className="d-flex align-items-center gap-3">
                                    <div
                                        className="border rounded-circle overflow-hidden shadow-sm d-flex justify-content-center align-items-center"
                                        style={{
                                            width: "75px",
                                            height: "75px",
                                            backgroundColor: darkMode ? "#222" : "#f8f9fa",
                                        }}
                                    >
                                        {preview ? (
                                            <img
                                                src={preview}
                                                alt="Logo preview"
                                                className="object-fit-cover w-100 h-100"
                                            />
                                        ) : (
                                            <i
                                                className="bi bi-image fs-3"
                                                style={{ color: secondaryText }}
                                            ></i>
                                        )}
                                    </div>
                                    <input
                                        type="file"
                                        className="form-control shadow-sm rounded-pill"
                                        style={{
                                            backgroundColor: bgInput,
                                            color: textColor,
                                            borderColor,
                                        }}
                                        onChange={handleLogoChange}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* ======= CATEGORÍAS ======= */}
                        <div className="mt-4">
                            <label className="fw-semibold mb-2">Categorías que maneja:</label>
                            <div className="row">
                                {[
                                    "Carton",
                                    "Vidrios",
                                    "Baterias",
                                    "Electronicos",
                                    "Organicos",
                                    "Papel",
                                    "Todo",
                                ].map((cat) => (
                                    <div className="col-md-3 col-6" key={cat}>
                                        <div className="form-check">
                                            <input
                                                type="checkbox"
                                                id={cat}
                                                className="form-check-input"
                                                checked={data.categorias.includes(cat)}
                                                onChange={() => handleCheckbox(cat)}
                                            />
                                            <label
                                                htmlFor={cat}
                                                className="form-check-label"
                                                style={{ color: secondaryText }}
                                            >
                                                {cat}
                                            </label>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* ======= ESTADO ======= */}
                        <div className="mt-4">
                            <div className="form-check form-switch">
                                <input
                                    className="form-check-input"
                                    type="checkbox"
                                    id="activoSwitch"
                                    checked={data.activo}
                                    onChange={(e) => setData("activo", e.target.checked)}
                                />
                                <label
                                    className="form-check-label fw-semibold"
                                    htmlFor="activoSwitch"
                                    style={{ color: secondaryText }}
                                >
                                    Empresa activa
                                </label>
                            </div>
                        </div>

                        {/* ======= BOTÓN GUARDAR ======= */}
                        <div className="text-end mt-4">
                            <button
                                type="submit"
                                className="btn rounded-pill px-4 py-2 fw-semibold shadow-sm"
                                style={{
                                    background:
                                        "linear-gradient(90deg, #007bff 0%, #00d4a1 100%)",
                                    color: "#fff",
                                    border: "none",
                                }}
                            >
                                <i className="bi bi-save me-2"></i> Guardar cambios
                            </button>
                        </div>

                        {/* Progreso */}
                        {progress && (
                            <div
                                className="mt-3 small text-center"
                                style={{ color: secondaryText }}
                            >
                                Subiendo archivo: {progress.percentage}%
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
