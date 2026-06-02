import mongoose from 'mongoose';

const pagoSchema = new mongoose.Schema({
    id_suscripcion: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Suscripcion',
        required: true,
    },
    monto: {
        type: mongoose.Schema.Types.Decimal128,
        required: true,
    },
    metodo_pago: {
        type: String,
        required: true,
        trim: true,
        maxlength: 50,
    },
    fecha_pago: {
        type: Date,
        default: Date.now,
    }
});

export default mongoose.model('Pago', pagoSchema);
