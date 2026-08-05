// src/components/ChatForm.jsx
import React, { useState } from 'react';

export default function ChatForm({ onEnviar, cargando }) {
    const [texto, setTexto] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!texto.trim() || cargando) return;
        onEnviar(texto);
        setTexto('');
    };

    const handleSugerencia = (frase) => {
        onEnviar(frase);
    };

    return (
        <div className="p-4 bg-white/60 backdrop-blur-md rounded-b-3xl border-t border-white/20">
        <div className="flex gap-2 mb-3 overflow-x-auto pb-1">
            <button
            type="button"
            onClick={() => handleSugerencia("Tengo mucha pereza de estudiar")}
            className="px-3 py-1.5 text-xs font-medium bg-white/80 hover:bg-white text-slate-700 rounded-full border border-slate-200/60 shadow-sm transition-all flex items-center gap-1.5 whitespace-nowrap"
            >
            ⚡ Tengo pereza
            </button>
            <button
            type="button"
            onClick={() => handleSugerencia("Me distraigo muy fácil con el celular")}
            className="px-3 py-1.5 text-xs font-medium bg-white/80 hover:bg-white text-slate-700 rounded-full border border-slate-200/60 shadow-sm transition-all flex items-center gap-1.5 whitespace-nowrap"
            >
            📱 Me distraigo fácil
            </button>
        </div>

        <form onSubmit={handleSubmit} className="relative flex items-center">
            <input
            type="text"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Escribe tu mensaje..."
            disabled={cargando}
            className="w-full py-3.5 pl-4 pr-14 text-sm bg-white/90 rounded-2xl border border-slate-200/80 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-slate-800 placeholder-slate-400 shadow-inner"
            />

            {/* BOTÓN CON FLECHA */}
            <button
            type="submit"
            disabled={!texto.trim() || cargando}
            className="absolute right-2 p-2.5 bg-gradient-to-tr from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-xl shadow-md transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed active:scale-95 flex items-center justify-center"
            >
            {cargando ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
                <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-4 h-4 transform rotate-40"
                >
                <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.917H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.917a.75.75 0 0 0 .926.941l17.25-8a.75.75 0 0 0 0-1.382l-17.25-8Z" />
                </svg>
            )}
            </button>
        </form>
        </div>
    );
}