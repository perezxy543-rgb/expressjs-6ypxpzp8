const express = require('express');
const app = express();

// Middlewares
app.use(express.json());
app.use(express.static('public'));

// Base de datos en memoria
let sugerencias = [];

// Ruta POST: Registrar una sugerencia
app.post('/api/sugerencias', (req, res) => {
  const { nombre, categoria, mensaje } = req.body;

  // Validación básica del lado del servidor
  if (!mensaje || mensaje.trim() === '') {
    return res.status(400).json({ error: 'El campo mensaje es obligatorio.' });
  }

  const nuevaSugerencia = {
    id: sugerencias.length + 1,
    nombre: nombre && nombre.trim() !== '' ? nombre : 'Anónimo',
    categoria: categoria || 'General',
    mensaje: mensaje.trim(),
    fecha: new Date().toISOString(),
  };

  sugerencias.push(nuevaSugerencia);
  res.status(201).json({
    ok: true,
    mensaje: 'Sugerencia registrada con éxito.',
    data: nuevaSugerencia,
  });
});

// Ruta GET: Obtener todas las sugerencias
app.get('/api/sugerencias', (req, res) => {
  res.status(200).json(sugerencias);
});

// Middleware para manejo de rutas inexistentes (Error 404)
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Inicio del servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});
