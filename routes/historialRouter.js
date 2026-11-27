import express from 'express';

import { verificarToken } from '../middlewares/verificarToken.js';

import {
    agregarManhwaAlHistorial,
    obtenerHistorial,
    eliminarCapituloHistorial
} from '../controllers/historialController.js';

const historialRouter = express.Router();

historialRouter.post(
    '/:manhwaId/:capitulo',
    verificarToken,
    agregarManhwaAlHistorial
);

historialRouter.get('/', verificarToken, obtenerHistorial);

historialRouter.delete('/:manhwaId/:capitulo', verificarToken, eliminarCapituloHistorial);

export default historialRouter;