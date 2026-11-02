// ─── Vistas del Panel Administrativo ─────────────────────────────────────────
// Cada vista se exporta con nombre para ser usada en App.js con React Router.

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import AdminPanelSection from "./AdminPanelSection";
import { BrandWordmark } from "./AdminUiElements";
import { ADMIN_EMAIL, ADMIN_PASSWORD, startAdminSession } from "../lib/adminAuth";

// ─── Assets decorativos (Acceso) ──────────────────────────────────────────────
// ─── EditorDeInicio ───────────────────────────────────────────────────────────
export const EditorDeInicio = AdminPanelSection;

// ─── Acceso (Login Administrativo) ────────────────────────────────────────────
export const Acceso = () => {
    const navigate = useNavigate();
    const [email, setEmail]             = useState("");
    const [password, setPassword]       = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [statusMessage, setStatusMessage] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
        if (email.trim().toLowerCase() !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
            setStatusMessage("El correo o la contraseña no son correctos.");
            return;
        }

        startAdminSession();
        navigate("/admin");
    };

    return (
        <main className="flex min-h-screen w-full items-stretch relative bg-[#f6f3ed]">
            {/* Panel izquierdo */}
            <aside className="hidden lg:flex flex-col lg:w-[46%] lg:max-w-[660px] shrink-0 min-h-screen items-start gap-7 p-10 xl:p-14 relative bg-[#143f43]">
                <BrandWordmark className="self-start text-[#f6f3ed]" />
                <img
                    className="relative self-stretch w-full h-[40vh] max-h-[480px] object-cover"
                    alt="Restaurante frente al océano Pacífico al atardecer"
                    src="/img/Nuestro-restaurante-inicio.svg"
                />
                <div className="flex flex-col items-start gap-3.5 relative self-stretch w-full flex-[0_0_auto]">
                    <p className="relative w-fit mt-[-1.00px] [font-family:'Cormorant_Garamond-Regular',Helvetica] font-normal text-[#f6f3ed] text-[46px] tracking-[0] leading-[normal]">
                        Sea parte de la Leyenda
                    </p>
                    <p className="relative w-fit [font-family:'Inter-Regular',Helvetica] font-normal text-[#cfdbd7] text-xs tracking-[0.14px] leading-[normal]">
                        BISTRO · BAR · LOUNGE
                    </p>
                    <p className="relative w-fit [font-family:'Inter-Regular',Helvetica] font-normal text-[#cfdbd7] text-[13px] tracking-[0] leading-[normal]">
                        Playa La Herradura · Lima, Perú
                    </p>
                </div>
                <p className="absolute left-14 bottom-[38px] [font-family:'Inter-Regular',Helvetica] font-normal text-[#afc3bd] text-[11px] tracking-[0] leading-[normal] whitespace-nowrap">
                    © 2026 El Salto del Fraile
                </p>
            </aside>

            {/* Panel derecho — Formulario */}
            <section className="flex flex-col min-h-screen items-start gap-8 pt-8 sm:pt-[52px] pb-9 px-6 sm:px-12 xl:px-[114px] relative flex-1 min-w-0">
                <div className="flex items-start justify-end gap-2 relative self-stretch w-full flex-[0_0_auto]">
                    <a
                        className="relative w-fit mt-[-1.00px] [font-family:'Inter-Regular',Helvetica] font-normal text-[#143f43] text-xs tracking-[0] leading-[normal]"
                        href="/"
                        aria-label="Ver sitio público"
                    >
                        Ver sitio público
                    </a>
                    <div className="relative w-4 h-4" aria-hidden="true">
                        <ArrowUpRight className="size-4" />
                    </div>
                </div>

                <div className="flex flex-col items-start gap-7 pt-6 lg:pt-[132px] pb-0 px-0 relative w-full max-w-md mx-auto lg:mx-0 lg:max-w-[552px] flex-[0_0_auto]">
                    <header className="flex flex-col items-start gap-3 relative self-stretch w-full flex-[0_0_auto]">
                        <div className="relative w-fit mt-[-1.00px] [font-family:'Inter-SemiBold',Helvetica] font-semibold text-[#143f43] text-[10px] tracking-[0.18px] leading-[normal] whitespace-nowrap">
                            EL SALTO DEL FRAILE
                        </div>
                        <h1 className="relative w-fit [font-family:'Inter-SemiBold',Helvetica] font-semibold text-[#213b3d] text-[32px] tracking-[-0.22px] leading-[normal]">
                            Acceso administrativo
                        </h1>
                        <p className="self-stretch text-[#687674] text-[13px] leading-[19.5px] relative [font-family:'Inter-Regular',Helvetica] font-normal tracking-[0]">
                            Gestiona el contenido del sitio y las solicitudes de nuestros visitantes.
                        </p>
                    </header>

                    <form
                        className="flex flex-col items-start gap-[22px] relative self-stretch w-full flex-[0_0_auto]"
                        onSubmit={handleSubmit}
                    >
                        {/* Campo Email */}
                        <div className="flex flex-col items-start gap-[7px] relative self-stretch w-full flex-[0_0_auto]">
                            <label
                                className="relative self-stretch mt-[-1.00px] [font-family:'Inter-SemiBold',Helvetica] font-semibold text-[#213b3d] text-xs tracking-[0] leading-[18px]"
                                htmlFor="email"
                            >
                                Correo electrónico
                            </label>
                            <div className="flex min-h-[42px] items-center gap-2 p-3 relative self-stretch w-full flex-[0_0_auto] bg-white rounded overflow-hidden border border-solid border-[#d6dcd4]">
                                <input
                                    className="min-w-0 flex-1 mt-[-1.00px] text-[#213b3d] text-[13px] leading-[19.5px] relative [font-family:'Inter-Regular',Helvetica] font-normal tracking-[0] outline-none"
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => { setEmail(e.target.value); setStatusMessage(""); }}
                                    placeholder="Ingresa tu correo de acceso"
                                    autoComplete="email"
                                    aria-describedby={statusMessage ? "login-status" : undefined}
                                    required
                                />
                                <Mail className="size-4 shrink-0 text-[#143f43]" aria-hidden="true" />
                            </div>
                        </div>

                        {/* Campo Contraseña */}
                        <div className="flex flex-col items-start gap-[7px] relative self-stretch w-full flex-[0_0_auto]">
                            <label
                                className="relative self-stretch mt-[-1.00px] [font-family:'Inter-SemiBold',Helvetica] font-semibold text-[#213b3d] text-xs tracking-[0] leading-[18px]"
                                htmlFor="password"
                            >
                                Contraseña
                            </label>
                            <div className="flex min-h-[42px] items-center gap-2 p-3 relative self-stretch w-full flex-[0_0_auto] bg-white rounded overflow-hidden border border-solid border-[#d6dcd4]">
                                <input
                                    className="min-w-0 flex-1 mt-[-1.00px] text-[#213b3d] text-[13px] leading-[19.5px] relative [font-family:'Inter-Regular',Helvetica] font-normal tracking-[0] outline-none"
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => { setPassword(e.target.value); setStatusMessage(""); }}
                                    placeholder="Ingresa tu contraseña"
                                    autoComplete="current-password"
                                    required
                                />
                                <button
                                    className="relative w-4 h-4 shrink-0"
                                    type="button"
                                    onClick={() => setShowPassword((v) => !v)}
                                    aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                                    aria-pressed={showPassword}
                                >
                                    {showPassword ? (
                                        <EyeOff className="size-4" aria-hidden="true" />
                                    ) : (
                                        <Eye className="size-4" aria-hidden="true" />
                                    )}
                                </button>
                            </div>
                            <div className="self-stretch text-[#687674] text-[11px] leading-[16.5px] relative [font-family:'Inter-Regular',Helvetica] font-normal tracking-[0]">
                                Mostrar / ocultar contraseña
                            </div>
                        </div>

                        {/* Olvidé mi contraseña */}
                        <div className="flex items-start justify-end relative self-stretch w-full flex-[0_0_auto]">
                            <button
                                className="relative w-fit mt-[-1.00px] [font-family:'Inter-SemiBold',Helvetica] font-semibold text-[#143f43] text-xs tracking-[0] leading-[normal]"
                                type="button"
                                onClick={() => setStatusMessage("La recuperación de contraseña no está configurada en esta maqueta.")}
                            >
                                Olvidé mi contraseña
                            </button>
                        </div>

                        {/* Botón Submit */}
                        <button
                            className="flex h-12 items-center justify-center gap-3 relative self-stretch w-full bg-[#143f43] rounded overflow-hidden hover:bg-[#213b3d] transition-colors"
                            type="submit"
                        >
                            <span className="[font-family:'Inter-SemiBold',Helvetica] font-semibold text-white text-[13px] tracking-[0] leading-[normal]">
                                Iniciar sesión
                            </span>
                            <span className="relative w-4 h-4" aria-hidden="true">
                                <ArrowRight className="size-4 text-white" aria-hidden="true" />
                            </span>
                        </button>

                        <div className="relative self-stretch w-full h-px bg-[#d6dcd4]" />

                        <div className="flex items-start gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
                            <LockKeyhole className="size-4 shrink-0 text-[#687674]" aria-hidden="true" />
                            <p className="flex-1 mt-[-1.00px] text-[#687674] text-xs leading-[18px] relative [font-family:'Inter-Regular',Helvetica] font-normal tracking-[0]">
                                Acceso restringido al personal autorizado del restaurante.
                            </p>
                        </div>

                        {statusMessage && (
                            <p className="rounded bg-[#ebe5d9] p-3 text-xs leading-relaxed text-[#213b3d]" id="login-status" role="status" aria-live="polite">
                                {statusMessage}
                            </p>
                        )}
                    </form>
                </div>

                <p className="mt-auto w-full max-w-md mx-auto lg:mx-0 lg:max-w-[552px] [font-family:'Inter-Regular',Helvetica] font-normal text-[#687674] text-[11px] tracking-[0] leading-[normal]">
                    Maqueta estática · Datos de ejemplo · Sin autenticación real
                </p>
            </section>
        </main>
    );
};

// ─── Resumen (Dashboard) ──────────────────────────────────────────────────────
export const Resumen = AdminPanelSection;

export default Acceso;
