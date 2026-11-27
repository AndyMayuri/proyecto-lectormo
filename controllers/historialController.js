
import { crearClienteAutenticado } from '../config/supabase.js';

// Agregar un capítulo al historial
export async function agregarManhwaAlHistorial(req, res) {

    const manhwaId = Number(req.params.manhwaId);
    const capitulo = Number(req.params.capitulo);

    const usuarioId = req.usuario.id;

    // Validar el ID del manhwa
    if (!Number.isInteger(manhwaId) || manhwaId <= 0) {
        return res.status(400).json({
            mensaje: 'El ID del manhwa no es válido'
        });
    }

    // Validar el número de capítulo
    if (!Number.isInteger(capitulo) || capitulo <= 0) {
        return res.status(400).json({
            mensaje: 'El número de capítulo no es válido'
        });
    }

    // Crear cliente autenticado
    const token = req.headers.authorization.split(' ')[1];
    const supabaseUsuario = crearClienteAutenticado(token);

    // Consultar el manhwa
    const { data: manhwa, error: errorManhwa } = await supabaseUsuario
        .from('manhwas')
        .select('capitulos')
        .eq('id', manhwaId)
        .maybeSingle();

    // Manejar errores de consulta
    if (errorManhwa) {
        return res.status(500).json({
            mensaje: 'No se pudo consultar el manhwa',
            error: errorManhwa.message
        });
    }

    // Verificar que exista el manhwa
    if (!manhwa) {
        return res.status(404).json({
            mensaje: 'El manhwa no existe'
        });
    }

    // Validar que el capítulo exista
    if (capitulo > manhwa.capitulos) {
        return res.status(400).json({
            mensaje: `El manhwa solamente tiene ${manhwa.capitulos} capítulos`
        });
    }

    // Insertar en el historial
    const { data, error } = await supabaseUsuario
        .from('historial_lectura')
        .insert({
            usuario_id: usuarioId,
            manhwa_id: manhwaId,
            capitulo: capitulo
        })
        .select()
        .single();

    // Manejar errores
    if (error) {

        // El capítulo ya está registrado
        if (error.code === '23505') {
            return res.status(409).json({
                mensaje: 'Este capítulo ya está registrado en tu historial'
            });
        }

        // Error de clave foránea
        if (error.code === '23503') {
            return res.status(404).json({
                mensaje: 'No existe el manhwa o el usuario relacionado'
            });
        }

        return res.status(500).json({
            mensaje: 'No se pudo registrar el capítulo',
            error: error.message
        });
    }

    return res.status(201).json({
        mensaje: 'Capítulo registrado correctamente',
        registro: data
    });
}

export async function obtenerHistorial(req, res){

}