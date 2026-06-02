import Suscripcion from '../models/suscripcion.model.js';

export const getSuscripciones = async (req, res) => {
    try {
        const suscripciones = await Suscripcion.find().populate('id_usuario', 'username email');
        res.json(suscripciones);
    } catch (error) {
        res.status(500).json({ message: ['Error al obtener suscripciones'] });
    }
};

export const getMiSuscripcion = async (req, res) => {
    try {
        const suscripcion = await Suscripcion.findOne({ id_usuario: req.user.id });
        if (!suscripcion)
            return res.status(404).json({ message: ['No tienes una suscripción activa'] });
        res.json(suscripcion);
    } catch (error) {
        res.status(500).json({ message: ['Error al obtener suscripción'] });
    }
};

export const createSuscripcion = async (req, res) => {
    try {
        const { id_usuario, tipo_plan, fecha_inicio, fecha_fin } = req.body;
        const newSuscripcion = new Suscripcion({
            id_usuario,
            tipo_plan,
            fecha_inicio: new Date(fecha_inicio),
            fecha_fin: new Date(fecha_fin),
        });
        const saved = await newSuscripcion.save();
        res.json(saved);
    } catch (error) {
        res.status(500).json({ message: ['Error al crear suscripción'] });
    }
};

export const updateSuscripcion = async (req, res) => {
    try {
        const updated = await Suscripcion.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updated)
            return res.status(404).json({ message: ['Suscripción no encontrada'] });
        res.json(updated);
    } catch (error) {
        res.status(500).json({ message: ['Error al actualizar suscripción'] });
    }
};

export const deleteSuscripcion = async (req, res) => {
    try {
        const deleted = await Suscripcion.findByIdAndDelete(req.params.id);
        if (!deleted)
            return res.status(404).json({ message: ['Suscripción no encontrada'] });
        res.json(deleted);
    } catch (error) {
        res.status(500).json({ message: ['Error al eliminar suscripción'] });
    }
};
