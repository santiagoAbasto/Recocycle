import { Head, Link, useForm } from "@inertiajs/react";
import GuestLayout from "@/Layouts/GuestLayout";
import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import TextInput from "@/Components/TextInput";
import Checkbox from "@/Components/Checkbox";
import PrimaryButton from "@/Components/PrimaryButton";
import { motion } from "framer-motion";

export default function Login({ status, canResetPassword, role = "usuario" }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: "",
        password: "",
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("login"), {
            onFinish: () => reset("password"),
        });
    };

    // 🎨 Paleta y estilo dinámico según el rol
    const colorConfig = {
        admin: {
            gradient: "from-emerald-900 via-green-800 to-emerald-950",
            accent: "text-emerald-300",
            button: "bg-emerald-600 hover:bg-emerald-700",
            ring: "focus:ring-emerald-400",
            title: "👑 Administrador",
        },
        recolector: {
            gradient: "from-yellow-700 via-amber-600 to-yellow-800",
            accent: "text-yellow-200",
            button: "bg-yellow-500 hover:bg-yellow-600 text-black font-semibold",
            ring: "focus:ring-yellow-400",
            title: "🚛 Recolector",
        },
        usuario: {
            gradient: "from-blue-800 via-cyan-700 to-blue-950",
            accent: "text-cyan-300",
            button: "bg-cyan-600 hover:bg-cyan-700 text-white",
            ring: "focus:ring-cyan-400",
            title: "👤 Usuario",
        },
    };

    const { gradient, accent, button, ring, title } =
        colorConfig[role] || colorConfig.usuario;

    return (
        <GuestLayout>
            <Head title={`Iniciar sesión - ${title}`} />

            <div
                className={`min-h-screen flex flex-col justify-center items-center bg-gradient-to-br ${gradient} relative overflow-hidden`}
            >
                {/* 🌿 Fondo ambiental */}
                <div className="absolute inset-0 bg-[url('/images/fondo-reciclaje.jpg')] bg-cover bg-center opacity-25 mix-blend-overlay blur-sm"></div>

                {/* 💡 Luces ambientales animadas */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.2),transparent_40%),radial-gradient(circle_at_75%_80%,rgba(255,255,255,0.1),transparent_40%)] animate-pulse"></div>

                {/* 🧊 Tarjeta principal */}
                <motion.div
                    className="relative z-10 w-full max-w-md bg-white/10 backdrop-blur-lg p-10 rounded-3xl shadow-2xl border border-white/20 text-center mx-3"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    {/* LOGO */}
                    <motion.img
                        src="/images/logo-recocycle.png"
                        alt="Logo Recocycle"
                        className="h-20 w-20 rounded-full border-2 border-white shadow-xl mb-4 mx-auto"
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                    />

                    {/* TÍTULO */}
                    <h1 className={`text-3xl font-bold mb-2 ${accent}`}>{title}</h1>
                    <p className="text-gray-200 text-sm mb-6">
                        Bienvenido(a) al portal de{" "}
                        {role === "admin"
                            ? "gestión interna"
                            : role === "recolector"
                                ? "recolección"
                                : "usuarios"}
                        . Inicia sesión para continuar.
                    </p>

                    {/* FORMULARIO */}
                    <form onSubmit={submit} className="w-full text-left">
                        {status && (
                            <div className="mb-4 text-sm font-medium text-green-400 text-center">
                                {status}
                            </div>
                        )}

                        <div className="mb-4">
                            <InputLabel
                                htmlFor="email"
                                value="Correo electrónico"
                                className="text-white"
                            />
                            <TextInput
                                id="email"
                                type="email"
                                name="email"
                                value={data.email}
                                className={`mt-1 block w-full text-black rounded-md focus:ring-2 ${ring}`}
                                autoComplete="username"
                                isFocused={true}
                                onChange={(e) => setData("email", e.target.value)}
                            />
                            <InputError message={errors.email} className="mt-2 text-red-300" />
                        </div>

                        <div className="mb-4">
                            <InputLabel
                                htmlFor="password"
                                value="Contraseña"
                                className="text-white"
                            />
                            <TextInput
                                id="password"
                                type="password"
                                name="password"
                                value={data.password}
                                className={`mt-1 block w-full text-black rounded-md focus:ring-2 ${ring}`}
                                autoComplete="current-password"
                                onChange={(e) => setData("password", e.target.value)}
                            />
                            <InputError
                                message={errors.password}
                                className="mt-2 text-red-300"
                            />
                        </div>

                        {/* ⚙️ Opciones */}
                        <div className="flex items-center justify-between mt-4">
                            <label className="flex items-center text-gray-200 text-sm">
                                <Checkbox
                                    name="remember"
                                    checked={data.remember}
                                    onChange={(e) => setData("remember", e.target.checked)}
                                />
                                <span className="ml-2">Recordarme</span>
                            </label>

                            {canResetPassword && (
                                <Link
                                    href={route("password.request")}
                                    className="text-sm text-gray-300 hover:text-white underline"
                                >
                                    ¿Olvidaste tu contraseña?
                                </Link>
                            )}
                        </div>

                        {/* BOTONES */}
                        <div className="mt-8 flex flex-col gap-3">
                            <PrimaryButton
                                className={`${button} w-full px-6 py-3 rounded-lg font-semibold shadow-lg transition-transform hover:scale-[1.02]`}
                                disabled={processing}
                            >
                                {processing ? "Ingresando..." : "INGRESAR"}
                            </PrimaryButton>

                            <Link
                                href={route("home")}
                                className="w-full bg-white/20 hover:bg-white/30 text-white px-6 py-2 rounded-lg font-medium shadow-md transition duration-300 ease-in-out hover:scale-[1.02]"
                            >
                                ⬅ Volver al menú principal
                            </Link>
                        </div>

                        {/* 🔗 Registro (solo usuarios) */}
                        {role === "usuario" && (
                            <p className="text-center text-sm text-gray-200 mt-6">
                                ¿No tienes cuenta?{" "}
                                <Link
                                    href={route("register")}
                                    className="text-yellow-300 hover:text-yellow-200 underline"
                                >
                                    Regístrate aquí
                                </Link>
                            </p>
                        )}
                    </form>

                    {/* FOOTER */}
                    <footer className="mt-6 text-xs text-gray-400 text-center">
                        © 2025 <strong>Recocycle</strong> — Todos los derechos reservados.
                    </footer>
                </motion.div>
            </div>
        </GuestLayout>
    );
}
