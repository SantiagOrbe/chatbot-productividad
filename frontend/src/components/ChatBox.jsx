// src/components/ChatBox.jsx
import React, { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';

export default function ChatBox({ mensajes, cargando }) {
    const chatEndRef = useRef(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [mensajes, cargando]);

    return (
        <main className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
        {mensajes.map((msg, idx) => (
            <MessageBubble key={idx} emisor={msg.emisor} texto={msg.texto} />
        ))}

        {cargando && (
            <div className="flex w-full items-center gap-3 justify-start">
            <div className="aurora-orb h-8 w-8 rounded-full flex-shrink-0" />
            <div className="glass-bubble px-4 py-2.5 rounded-2xl text-xs text-slate-600 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-indigo-500 animate-ping" />
                Pensando respuesta...
            </div>
            </div>
        )}
        <div ref={chatEndRef} />
        </main>
    );
}