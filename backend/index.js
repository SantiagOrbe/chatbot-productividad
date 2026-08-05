// backend/index.js
const express = require('express');
const cors = require('cors');
const { procesarEstrategia } = require('./services/motorDecisiones');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/chat', (req, res) => {
    const { mensaje, estado } = req.body;
    
    if (!mensaje) {
        return res.status(400).json({ error: 'El mensaje es obligatorio' });
    }

    const resultado = procesarEstrategia(mensaje, estado);
    res.json(resultado);
    
    });

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor de Focusly activo en http://localhost:${PORT}`);
});