import mongoose from 'mongoose';

const suscripcionSchema = new mongoose.Schema({
    id_usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    tipo_plan: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100,
    },
    fecha_inicio: {
        type: Date,
        required: true,
    },
    fecha_fin: {
        type: Date,
        required: true,
    },
    estado: {
        type: String,
        enum: ['activa', 'vencida'],
        default: 'activa',
    }
});

export default mongoose.model('Suscripcion', suscripcionSchema);
