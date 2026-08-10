const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Servir archivos estáticos (CSS, JS, imágenes) desde la raíz
app.use(express.static(path.join(__dirname)));

// === RUTA RAÍZ: Cargar la página principal del kiosco ===
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// === ENDPOINTS DE LA API ===
app.get('/api/zonas', (req, res) => {
  const rutaJson = path.join(__dirname, 'data', 'zonas.json');
  fs.readFile(rutaJson, 'utf8', (err, data) => {
    if (err) {
      console.error('Error al leer zonas.json:', err);
      return res.status(500).json({ error: 'No se pudo leer el archivo de zonas.' });
    }
    res.setHeader('Content-Type', 'application/json');
    res.send(data);
  });
});

app.post('/api/guardar-zonas', (req, res) => {
  const nuevosDatos = req.body;
  const rutaJson = path.join(__dirname, 'data', 'zonas.json');

  fs.writeFile(rutaJson, JSON.stringify(nuevosDatos, null, 2), 'utf8', (err) => {
    if (err) {
      console.error('Error al guardar zonas:', err);
      return res.status(500).json({ error: 'No se pudieron guardar los datos.' });
    }
    res.json({ mensaje: '¡Datos actualizados con éxito!' });
  });
});

app.listen(PORT, () => {
  console.log(`Servidor activo en el puerto ${PORT}`);
});