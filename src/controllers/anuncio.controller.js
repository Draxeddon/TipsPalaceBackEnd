import Anuncio from '../models/anuncio.model.js';

export const getAnuncios = async (req, res) => {
    try {
        const anuncios = await Anuncio.find().populate('id_usuario', 'username');
        res.json(anuncios);
    } catch (error) {
        res.status(500).json({ message: ['Error al obtener anuncios'] });
    }
};

export const createAnuncio = async (req, res) => {
    try {
        const { titulo, contenido } = req.body;
        const newAnuncio = new Anuncio({ titulo, contenido, id_usuario: req.user.id });
        const saved = await newAnuncio.save();
        res.json(saved);
    } catch (error) {
        res.status(500).json({ message: ['Error al crear anuncio'] });
    }
};

export const getAnuncio = async (req, res) => {
    try {
        const anuncio = await Anuncio.findById(req.params.id);
        if (!anuncio)
            return res.status(404).json({ message: ['Anuncio no encontrado'] });
        res.json(anuncio);
    } catch (error) {
        res.status(500).json({ message: ['Error al obtener anuncio'] });
    }
};

export const updateAnuncio = async (req, res) => {
    try {
        const updated = await Anuncio.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updated)
            return res.status(404).json({ message: ['Anuncio no encontrado'] });
        res.json(updated);
    } catch (error) {
        res.status(500).json({ message: ['Error al actualizar anuncio'] });
    }
};

export const deleteAnuncio = async (req, res) => {
    try {
        const deleted = await Anuncio.findByIdAndDelete(req.params.id);
        if (!deleted)
            return res.status(404).json({ message: ['Anuncio no encontrado'] });
        res.json(deleted);
    } catch (error) {
        res.status(500).json({ message: ['Error al eliminar anuncio'] });
    }
};
