// Importamos express y cors
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

// Habilitar CORS para todas las rutas
app.use(cors());

// Middleware para interpretar JSON
app.use(express.json());

// Arreglo en memoria para almacenar tareas
let tareas = [
    { id: 1, descripcion: "Limpiar los muebles", fechaAlta: "2025-08-25", realizada: false },
    { id: 2, descripcion: "Bañar al perro", fechaAlta: "2025-08-26", realizada: true },
    { id: 3, descripcion: "Pagar la luz", fechaAlta: "2025-08-27", realizada: false }
];

// Ruta de prueba
app.get('/', (req, res) => {
    res.send('Servidor Express funcionando 🚀');
});

// Obtener todas las tareas
app.get('/tareas', (req, res) => {
    res.json(tareas);
});

// Obtener una tarea por ID
app.get('/tareas/:id', (req, res) => {
    const tarea = tareas.find(t => t.id === parseInt(req.params.id));
    if (!tarea) {
        return res.status(404).json({ mensaje: "Tarea no encontrada" });
    }
    res.json(tarea);
});

// Insertar una nueva tarea
app.post('/tareas', (req, res) => {
    const nuevaTarea = req.body;
    nuevaTarea.id = tareas.length ? tareas[tareas.length - 1].id + 1 : 1;
    if (!nuevaTarea.fechaAlta) {
        nuevaTarea.fechaAlta = new Date().toISOString().split('T')[0];
    }
    nuevaTarea.realizada = nuevaTarea.realizada || false;
    tareas.push(nuevaTarea);
    res.status(201).json({ mensaje: "Tarea agregada", tarea: nuevaTarea });
});

// Editar una tarea por ID
app.put('/tareas/:id', (req, res) => {
    const tareaIndex = tareas.findIndex(t => t.id === parseInt(req.params.id));
    if (tareaIndex === -1) {
        return res.status(404).json({ mensaje: "Tarea no encontrada" });
    }
    tareas[tareaIndex] = { ...tareas[tareaIndex], ...req.body };
    res.json({ mensaje: "Tarea actualizada", tarea: tareas[tareaIndex] });
});

// Eliminar una tarea por ID
app.delete('/tareas/:id', (req, res) => {
    const tareaIndex = tareas.findIndex(t => t.id === parseInt(req.params.id));
    if (tareaIndex === -1) {
        return res.status(404).json({ mensaje: "Tarea no encontrada" });
    }
    const tareaEliminada = tareas.splice(tareaIndex, 1);
    res.json({ mensaje: "Tarea eliminada", tarea: tareaEliminada });
});

// Iniciamos el servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
