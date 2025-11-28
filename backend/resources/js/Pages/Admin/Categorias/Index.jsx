import AppLayout from "@/Layouts/AppLayout";
import { Link, useForm } from "@inertiajs/react";
import Swal from "sweetalert2";
import "animate.css";
import { motion } from "framer-motion";

export default function Index({ auth, categorias }) {
  const { delete: destroy } = useForm();

  const handleDelete = (id) => {
    Swal.fire({
      title: "¿Eliminar categoría?",
      text: "Esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then((result) => {
      if (result.isConfirmed) {
        destroy(route("admin.categorias.destroy", id));
        Swal.fire("Eliminado", "La categoría ha sido eliminada.", "success");
      }
    });
  };

  return (
    <AppLayout title="Categorías" auth={auth}>
      <motion.div
        className="p-6 space-y-6 animate__animated animate__fadeIn"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* Encabezado */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <h1 className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
            ♻️ Categorías
          </h1>
          <Link
            href={route("admin.categorias.create")}
            className="inline-flex items-center px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition duration-300 shadow-md hover:shadow-lg"
          >
            <i className="bi bi-plus-circle-fill mr-2"></i>
            Nueva Categoría
          </Link>
        </div>

        {/* Tarjeta contenedora */}
        <div className="bg-white dark:bg-gray-900 shadow-xl rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-emerald-600 dark:bg-emerald-700 text-white">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                    #
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                    Nombre
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                    Descripción
                  </th>
                  <th className="px-6 py-3 text-center text-sm font-semibold uppercase tracking-wider">
                    Acciones
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {categorias.length === 0 ? (
                  <tr>
                    <td
                      colSpan="4"
                      className="text-center py-6 text-gray-500 dark:text-gray-400"
                    >
                      No hay categorías registradas.
                    </td>
                  </tr>
                ) : (
                  categorias.map((c, i) => (
                    <motion.tr
                      key={c.id}
                      className="hover:bg-emerald-50 dark:hover:bg-gray-800 transition-colors"
                      whileHover={{ scale: 1.01 }}
                    >
                      <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">
                        {i + 1}
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-gray-900 dark:text-white">
                        {c.nombre}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                        {c.descripcion || "-"}
                      </td>
                      <td className="px-6 py-4 text-center space-x-2">
                        <Link
                          href={route("admin.categorias.edit", c.id)}
                          className="inline-flex items-center px-3 py-1.5 rounded-md bg-yellow-500 hover:bg-yellow-600 text-white transition"
                          title="Editar"
                        >
                          <i className="bi bi-pencil-fill"></i>
                        </Link>
                        <button
                          onClick={() => handleDelete(c.id)}
                          className="inline-flex items-center px-3 py-1.5 rounded-md bg-red-600 hover:bg-red-700 text-white transition"
                          title="Eliminar"
                        >
                          <i className="bi bi-trash-fill"></i>
                        </button>
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </AppLayout>
  );
}
