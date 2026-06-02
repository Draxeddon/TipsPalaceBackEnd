import mongoose from 'mongoose';

const mensajeSchema = new mongoose.Schema({
    id_emisor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    id_receptor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    contenido: {
        type: String,
        required: true,
    },
    fecha_envio: {
        type: Date,
        default: Date.now,
    }
});

export default mongoose.model('Mensaje', mensajeSchema);
