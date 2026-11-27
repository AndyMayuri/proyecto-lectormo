import { supabase, crearClienteAutenticado } from '../config/supabase.js';

// Obtener todos los manhwas
export async function obtenerManhwas(req, res) {
    
    const { data, error } = await supabase
        .from('manhwas')
        .select('*');

    if (error) {
        return res.status(500).json({
            mensaje: 'Error al obtener los manhwas',
            error: error.message
        });
    }

    return res.status(200).json(data);
}

// Obtener manhwa por ID
export async function obtenerManhwaPorId(req, res) {
    const id = Number(req.params.id);

    const { data, error } = await supabase
        .from('manhwas')
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        if (error.code === 'PGRST116') {
        return res.status(404).json({
            mensaje: 'Manhwa no encontrado'
        });
        }

        return res.status(500).json({
            mensaje: 'Error al consultar el manhwa',
            error: error.message
        });
    }

    return res.status(200).json(data);
}

// Obtener manhwas por género
export async function obtenerManwhasPorGenero(req, res) {
    const genero = req.params.genero;

    const { data, error } = await supabase
        .from('manhwas')
        .select('*')
        .contains('genero', [genero]);

    if (error) {
        return res.status(500).json({
            mensaje: 'Error al consultar los manhwas',
            error: error.message
        });
    }

    if (data.length === 0) {
        return res.status(404).json({
            mensaje: 'No se encontraron manhwas con ese género'
        });
    }

    return res.status(200).json(data);
}
// Obtener manhwas por título
export async function obtenerManhwasPorTitulo(req, res) {
    const titulo = req.params.titulo;

    const { data, error } = await supabase
        .from('manhwas')
        .select('*')
        .ilike('titulo', `%${titulo}%`);

    if (error) {
        return res.status(500).json({
            mensaje: 'Error al consultar los manhwas',
            error: error.message
        });
    }

    if (data.length === 0) {
        return res.status(404).json({
            mensaje: 'Manhwa no encontrado'
        });
    }

    return res.status(200).json(data);
}

// Agregar un manhwa
export async function agregarManhwa(req, res) {
    const nuevoManhwa = {
        titulo: req.body.titulo,
        autor: req.body.autor,
        estado: req.body.estado,
        capitulos: req.body.capitulos,
        genero: req.body.genero
    };

    const { data, error } = await supabase
        .from('manhwas')
        .insert([nuevoManhwa])
        .select()
        .single();
    if (error) {
        return res.status(500).json({
            mensaje: 'Error al agregar el manhwa',
            error: error.message
            });
    }

    return res.status(201).json(data);
}


// Actualizar estado
export async function actualizarEstado(req, res) {
    const id = Number(req.params.id);

    if (!req.body.estado) {
        return res.status(400).json({
            mensaje: 'Debe proporcionar un estado'
        });
    }

    const { data, error } = await supabase
        .from('manhwas')
        .update({ estado: req.body.estado })
        .eq('id', id)
        .select()
        .single();

    if (error) {
        if (error.code === 'PGRST116') {
            return res.status(404).json({
                mensaje: 'Manhwa no encontrado'
            });
        }

        return res.status(500).json({
            mensaje: 'Error al actualizar el manhwa',
            error: error.message
        });
    }

    return res.status(200).json(data);
}

// Eliminar manhwa
export async function eliminarManhwa(req, res) {
    const id = Number(req.params.id);

    const { data, error } = await supabase
        .from('manhwas')
        .delete()
        .eq('id', id)
        .select()
        .single();

    if (error) {
        if (error.code === 'PGRST116') {
            return res.status(404).json({
                mensaje: 'Manhwa no encontrado'
            });
        }

        return res.status(500).json({
            mensaje: 'Error al eliminar el manhwa',
            error: error.message
        });
    }

    return res.status(204).end();
}



// Agregar reseña a un manhwa
export async function agregarReseña(req, res) {
    const manhwaId = Number(req.params.manhwaId);
    const usuarioId = req.usuario.id;
    const { puntuacion } = req.body;

    // Validar ID del manhwa
    if (!Number.isInteger(manhwaId) || manhwaId <= 0) {
        return res.status(400).json({
            mensaje: 'El ID del manhwa no es válido'
        });
    }

    // Validar puntuación
    if (!Number.isInteger(puntuacion) || puntuacion < 1 || puntuacion > 5) {
        return res.status(400).json({
            mensaje: 'La puntuación debe ser un número entero entre 1 y 5'
        });
    }

    // Crear cliente autenticado
    const token = req.headers.authorization.split(' ')[1];
    const supabaseUsuario = crearClienteAutenticado(token);

    // Insertar reseña
    const { data, error } = await supabaseUsuario
        .from('resenas')
        .insert({
            usuario_id: usuarioId,
            manhwa_id: manhwaId,
            puntuacion
        })
        .select()
        .single();

    // Manejar errores
    if (error) {
        if (error.code === '23505') {
            return res.status(409).json({
                mensaje: 'Ya publicaste una puntuación para este manhwa'
            });
        }

        if (error.code === '23503') {
            return res.status(404).json({
                mensaje: 'El manhwa no existe'
            });
        }

        return res.status(500).json({
            mensaje: 'No se pudo agregar la puntuación',
            error: error.message
        });
    }

    return res.status(201).json({
        mensaje: 'Puntuación agregada correctamente',
        resena: data
    });
}


// Modificar reseña
export async function modificarReseña(req, res) {
    const manhwaId = Number(req.params.manhwaId);
    const usuarioId = req.usuario.id;
    const { puntuacion } = req.body;

    // Validar ID del manhwa
    if (!Number.isInteger(manhwaId) || manhwaId <= 0) {
        return res.status(400).json({
            mensaje: 'El ID del manhwa no es válido'
        });
    }

    // Validar puntuación
    if (!Number.isInteger(puntuacion) || puntuacion < 1 || puntuacion > 5) {
        return res.status(400).json({
            mensaje: 'La puntuación debe ser un número entero entre 1 y 5'
        });
    }

    // Crear cliente autenticado
    const token = req.headers.authorization.split(' ')[1];
    const supabaseUsuario = crearClienteAutenticado(token);

    // Modificar reseña
    const { data, error } = await supabaseUsuario
        .from('resenas')
        .update({
            puntuacion
        })
        .eq('usuario_id', usuarioId)
        .eq('manhwa_id', manhwaId)
        .select()
        .single();

    // Manejar errores
    if (error) {
        if (error.code === 'PGRST116') {
            return res.status(404).json({
                mensaje: 'No existe una reseña de este usuario para este manhwa'
            });
        }

        return res.status(500).json({
            mensaje: 'No se pudo modificar la puntuación',
            error: error.message
        });
    }

    return res.status(200).json({
        mensaje: 'Puntuación modificada correctamente',
        resena: data
    });
}


// Eliminar reseña
export async function eliminarReseña(req, res) {
    
}

// Manhwas mejor valorados
export async function obtenerManhwasMejorPuntuados(req, res) {
    
}