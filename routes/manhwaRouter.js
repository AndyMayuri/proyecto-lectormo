import express from 'express';

import { verificarToken } from '../middlewares/verificarToken.js';

import {
    obtenerManhwas,
    obtenerManhwaPorId,
    obtenerManwhasPorGenero,
    obtenerManhwasPorTitulo,
    agregarManhwa,
    actualizarEstado,
    eliminarManhwa,
    agregarReseña,
    modificarReseña,
    eliminarReseña,
    obtenerManhwasMejorPuntuados
} from '../controllers/manhwaController.js';

const manhwaRouter = express.Router();

// Obtener todos
manhwaRouter.get('/', obtenerManhwas);

// Obtener por género
manhwaRouter.get('/genero/:genero', obtenerManwhasPorGenero);

// Obtener por título
manhwaRouter.get('/titulo/:titulo', obtenerManhwasPorTitulo);

// Obtener por ID
manhwaRouter.get('/:id', obtenerManhwaPorId);

// Agregar manhwa
manhwaRouter.post('/', agregarManhwa);

// Actualizar estado
manhwaRouter.patch('/:id', actualizarEstado);

// Eliminar manhwa
manhwaRouter.delete('/:id', eliminarManhwa);

// Reseñar un manhwa
manhwaRouter.post('/:manhwaId/resenas', verificarToken, agregarReseña);

// Modificar reseña
manhwaRouter.patch('/:manhwaId/resenas', verificarToken, modificarReseña);

// Eliminar reseña
manhwaRouter.delete('/:manhwaId/resenas', verificarToken, eliminarReseña);

// Manhwas mejor valorados
manhwaRouter.get('/mejor-valorados', obtenerManhwasMejorPuntuados);


export default manhwaRouter;