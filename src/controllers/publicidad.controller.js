import Publicidad from '../models/publicidad.model.js';

export const getPublicidades = async (req, res) => {
    try {
        const publicidades = await Publicidad.find();
        res.json(publicidades);
    } catch (error) {
        res.status(500).json({ message: ['Error al obtener publicidades'] });
    }
};

export const createPublicidad = async (req, res) => {
    try {
        const { nombre, contenido, fecha_inicio, fecha_fin } = req.body;
        const newPublicidad = new Publicidad({
            nombre,
            contenido,
            fecha_inicio: new Date(fecha_inicio),
            fecha_fin: new Date(fecha_fin),
            id_usuario: req.user.id,
        });
        const saved = await newPublicidad.save();
        res.json(saved);
    } catch (error) {
        res.status(500).json({ message: ['Error al crear publicidad'] });
    }
};

export const getPublicidad = async (req, res) => {
    try {
        const publicidad = await Publicidad.findById(req.params.id);
        if (!publicidad)
            return res.status(404).json({ message: ['Publicidad no encontrada'] });
        res.json(publicidad);
    } catch (error) {
        res.status(500).json({ message: ['Error al obtener publicidad'] });
    }
};

export const updatePublicidad = async (req, res) => {
    try {
        const updated = await Publicidad.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updated)
            return res.status(404).json({ message: ['Publicidad no encontrada'] });
        res.json(updated);
    } catch (error) {
        res.status(500).json({ message: ['Error al actualizar publicidad'] });
    }
};

export const deletePublicidad = async (req, res) => {
    try {
        const deleted = await Publicidad.findByIdAndDelete(req.params.id);
        if (!deleted)
            return res.status(404).json({ message: ['Publicidad no encontrada'] });
        res.json(deleted);
    } catch (error) {
        res.status(500).json({ message: ['Error al eliminar publicidad'] });
    }
};
