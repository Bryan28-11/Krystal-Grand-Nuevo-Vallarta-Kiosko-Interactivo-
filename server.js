const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
// Render asigna dinámicamente el puerto mediante process.env.PORT
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Servir archivos estáticos (HTML, CSS, JS, Imágenes) desde la raíz
app.use(express.static(path.join(__dirname)));

// Endpoint para leer zonas.json en tiempo real
app.get('/api/zonas', (req, res) => {
  const rutaJson = path.join(__dirname, 'data', 'zonas.json');
  fs.readFile(rutaJson, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ error: 'Error al leer las zonas' });
    }
    res.json(JSON.parse(data));
  });
});

// Endpoint para guardar cambios en zonas.json desde el Admin
app.post('/api/guardar-zonas', (req, res) => {
  const nuevosDatos = req.body;
  const rutaJson = path.join(__dirname, 'data', 'zonas.json');

  fs.writeFile(rutaJson, JSON.stringify(nuevosDatos, null, 2), 'utf8', (err) => {
    if (err) {
      console.error('Error al guardar zonas:', err);
      return res.status(500).json({ error: 'No se pudieron guardar los datos.' });
    }
    console.log('zonas.json actualizado con éxito desde el Admin.');
    res.json({ mensaje: '¡Datos actualizados con éxito en el Kiosco!' });
  });
});

app.listen(PORT, () => {
  console.log(`Servidor del Kiosco activo en el puerto ${PORT}`);
});