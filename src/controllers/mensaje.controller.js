import Mensaje from '../models/mensaje.model.js';

export const getMensajes = async (req, res) => {
    try {
        const mensajes = await Mensaje.find({
            $or: [{ id_emisor: req.user.id }, { id_receptor: req.user.id }]
        }).populate('id_emisor id_receptor', 'username');
        res.json(mensajes);
    } catch (error) {
        res.status(500).json({ message: ['Error al obtener mensajes'] });
    }
};

export const getConversacion = async (req, res) => {
    try {
        const { id } = req.params;
        const mensajes = await Mensaje.find({
            $or: [
                { id_emisor: req.user.id, id_receptor: id },
                { id_emisor: id, id_receptor: req.user.id }
            ]
        }).sort({ fecha_envio: 1 });
        res.json(mensajes);
    } catch (error) {
        res.status(500).json({ message: ['Error al obtener conversación'] });
    }
};

export const sendMensaje = async (req, res) => {
    try {
        const { id_receptor, contenido } = req.body;
        const newMensaje = new Mensaje({ id_emisor: req.user.id, id_receptor, contenido });
        const saved = await newMensaje.save();
        res.json(saved);
    } catch (error) {
        res.status(500).json({ message: ['Error al enviar mensaje'] });
    }
};

export const deleteMensaje = async (req, res) => {
    try {
        const deleted = await Mensaje.findByIdAndDelete(req.params.id);
        if (!deleted)
            return res.status(404).json({ message: ['Mensaje no encontrado'] });
        res.json(deleted);
    } catch (error) {
        res.status(500).json({ message: ['Error al eliminar mensaje'] });
    }
};
