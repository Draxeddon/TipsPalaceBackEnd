import mongoose from 'mongoose';

const anuncioSchema = new mongoose.Schema({
    titulo: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100,
    },
    contenido: {
        type: String,
        required: true,
    },
    fecha_publicacion: {
        type: Date,
        default: Date.now,
    },
    id_usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    }
});

export default mongoose.model('Anuncio', anuncioSchema);
