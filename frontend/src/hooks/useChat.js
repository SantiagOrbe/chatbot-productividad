// src/hooks/useChat.js
import { useState } from 'react';

export function useChat() {
    const [mensajes, setMensajes] = useState([
        {
        emisor: 'bot',
        texto: '¡Hola! Soy tu Coach de Productividad. ¿En qué te estás trabando hoy: procrastinación, falta de enfoque o saturación?'
        }
    ]);
    const [estadoChat, setEstadoChat] = useState('INICIO');
    const [cargando, setCargando] = useState(false);

    const enviarMensaje = async (textoInput) => {
        if (!textoInput.trim() || cargando) return;

        // 1. Agregar mensaje del usuario a la vista
        setMensajes((prev) => [...prev, { emisor: 'usuario', texto: textoInput }]);
        setCargando(true);

        try {
        const res = await fetch('http://localhost:3000/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
            mensaje: textoInput,
            estado: estadoChat
            })
        });

        const data = await res.json();

        // 2. Simular tiempo de "pensamiento" de 1.5 segundos
        setTimeout(() => {
            setMensajes((prev) => [...prev, { emisor: 'bot', texto: data.respuesta }]);
            setEstadoChat(data.nuevoEstado);
            setCargando(false);
        }, 1500);

        } catch (error) {
        console.error('Error conectando con el servidor:', error);
        setCargando(false);
        }
    };

    return { mensajes, estadoChat, cargando, enviarMensaje };
}