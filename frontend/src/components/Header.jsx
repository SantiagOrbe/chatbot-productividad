// src/components/Header.jsx
import React from 'react';

export default function Header({ estadoChat }) {
    return (
        <header className="header">
        <h1 className="header-title">Areté - Coach de Productividad</h1>
        <p className="header-subtitle">
            Sistema Basado en Reglas | Estado actual: <span className="badge">{estadoChat}</span>
        </p>
        </header>
    );
}