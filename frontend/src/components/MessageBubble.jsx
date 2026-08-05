// src/components/MessageBubble.jsx
import React from 'react';

export default function MessageBubble({ emisor, texto }) {
    const isBot = emisor === 'bot';

    return (
        <div className={`flex w-full items-end gap-3 ${isBot ? 'justify-start' : 'justify-end'}`}>
        {/* Avatar Orbe Aurora si es el Bot */}
        {isBot && (
            <div className="aurora-orb h-8 w-8 rounded-full flex-shrink-0 flex items-center justify-center text-white text-xs font-bold">
            FC
            </div>
        )}

        {/* Burbuja de chat con Glassmorphism */}
        <div
            className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
            isBot
                ? 'glass-bubble text-slate-800 rounded-bl-sm shadow-sm'
                : 'cta-gradient-btn text-white rounded-br-sm font-medium'
            }`}
        >
            {texto}
        </div>
        </div>
    );
}