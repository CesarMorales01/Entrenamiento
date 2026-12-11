import React, { useState } from "react";

const Dashboard = () => {
    return (
        <div className="min-h-screen bg-blue-950 text-white font-sans antialiased">
            {/* Barra de Navegación */}
            <header className="sticky top-0 z-10 bg-blue-950/90 backdrop-blur-sm shadow-xl border-b-4 border-yellow-500/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                        {/* Logo usando el SVG del rayo */}
                        <svg
                            style={{ color: "yellow" }}
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                        </svg>
                        <span className="text-2xl font-extrabold tracking-tight text-white">
                            Be<span className="text-yellow-400">Fit</span>
                        </span>
                    </div>
                    <div className="space-x-4 flex items-center">
                        <a
                            className="px-6 py-2 text-sm font-bold rounded-lg bg-yellow-400 text-blue-950 shadow-lg shadow-yellow-400/40 hover:bg-yellow-300 transition duration-300 transform hover:scale-105 active:scale-95"
                            href={route("login")}
                        >
                            Iniciar Sesión
                        </a>
                    </div>
                </div>
            </header>

            <main>
                {/* 1. Sección Hero Principal (Motivacional) */}
                <section className="relative pt-20 pb-28 md:pt-36 md:pb-48 overflow-hidden text-center bg-blue-900/50">
                    {/* Degradado de fondo de enfoque */}
                    <div className="absolute inset-0 opacity-20 bg-gradient-to-br from-blue-950 to-blue-800 pointer-events-none"></div>

                    <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
                        {/* Frase Motivadora - Foco y Disciplina */}
                        <p className="text-base font-bold uppercase tracking-widest text-yellow-400 mb-4 animate-pulse">
                            NO ES SUERTE, ES PLANIFICACIÓN
                        </p>

                        <h1 className="text-6xl sm:text-8xl font-black mb-8 leading-tight">
                            Entrena con{" "}
                            <span className="text-yellow-400 block sm:inline-block">
                                Propósito
                            </span>
                        </h1>

                        {/* Texto Motivador de la Vida Saludable/Gimnasio */}
                        <p className="text-xl text-blue-200 mb-12 max-w-3xl mx-auto">
                            "La disciplina es elegir entre lo que quieres ahora
                            y lo que más quieres. ¡Cada rutina cuenta!"
                        </p>

                        {/* Botón CTA - Único y Destacado */}
                        <a
                            href={route("register")}
                            className="px-10 py-4 text-lg font-extrabold rounded-xl bg-yellow-400 text-blue-950 shadow-2xl shadow-yellow-400/50 hover:bg-yellow-300 transition duration-300 transform hover:scale-110 active:scale-100 ease-out"
                            style={{ minWidth: "250px" }}
                        >
                            Registrarse
                        </a>
                    </div>
                </section>
            </main>

            {/* Pie de Página */}
            <footer className="bg-blue-950 border-t border-blue-800 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-blue-400 text-sm">
                    <a href="http://tupaginaweb.site/"> Copyright GenialApp.</a>
                </div>
            </footer>
        </div>
    );
};

export default Dashboard;
