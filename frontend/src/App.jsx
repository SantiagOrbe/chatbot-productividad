// src/App.jsx
import React, { useState } from 'react';
import ChatBox from './components/ChatBox';
import ChatForm from './components/ChatForm';

export default function App() {
  const [mensajes, setMensajes] = useState([
    { 
      emisor: 'bot', 
      texto: '¡Hola! Soy Focusly, tu coach de ejecución y productividad. Dime, ¿en qué te estás trabando hoy: procrastinación, falta de enfoque o saturación de tareas?' 
    }
  ]);
  
  const [estadoConversacion, setEstadoConversacion] = useState('INICIO');
  const [cargando, setCargando] = useState(false);

  const handleEnviar = async (texto) => {
    setMensajes((prev) => [...prev, { emisor: 'usuario', texto }]);
    setCargando(true);

    try {
      const response = await fetch('http://localhost:3000/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          mensaje: texto, 
          estado: estadoConversacion 
        }),
      });

      if (!response.ok) {
        throw new Error('Error en la respuesta del servidor');
      }

      const data = await response.json();

      if (data.nuevoEstado) {
        setEstadoConversacion(data.nuevoEstado);
      }

      setMensajes((prev) => [
        ...prev,
        { emisor: 'bot', texto: data.respuesta || 'Sin respuesta del servidor.' }
      ]);

    } catch (error) {
      console.error('Error al conectar con el backend:', error);
      setMensajes((prev) => [
        ...prev,
        { emisor: 'bot', texto: '⚠️ No pude conectar con el servidor. Revisa que el backend en el puerto 3000 esté activo.' }
      ]);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="app-shell-bg min-h-screen w-full flex items-center justify-center p-2 sm:p-6">
      <div className="w-full max-w-lg h-[88vh] flex flex-col justify-between rounded-3xl overflow-hidden shadow-2xl border border-white/40 backdrop-blur-md bg-white/30">
        
        {/* ENCABEZADO / HEADER */}
        <header className="px-6 py-4 bg-white/70 backdrop-blur-md border-b border-white/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Avatar / Orbe con degradado */}
            <div className="aurora-orb h-10 w-10 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-md">
              FC
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-800 leading-tight">Focusly</h1>
              <p className="text-xs text-slate-500 font-medium">Tu coach de productividad</p>
            </div>
          </div>

          {/* Indicador de estado en línea */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-semibold text-emerald-600">Activo</span>
          </div>
        </header>

        {/* ÁREA DE CHAT Y FORMULARIO */}
        <ChatBox mensajes={mensajes} cargando={cargando} />
        <ChatForm onEnviar={handleEnviar} cargando={cargando} />
      </div>
    </div>
  );
}