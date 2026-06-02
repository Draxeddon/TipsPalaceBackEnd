import Pago from '../models/pago.model.js';

export const getPagos = async (req, res) => {
    try {
        const pagos = await Pago.find().populate('id_suscripcion');
        const serializable = pagos.map((pago) => ({
            ...pago.toObject(),
            monto: pago.monto?.toString(),
        }));
        res.json(serializable);
    } catch (error) {
        res.status(500).json({ message: ['Error al obtener pagos'] });
    }
};

export const createPago = async (req, res) => {
    try {
        const { id_suscripcion, monto, metodo_pago } = req.body;
        const newPago = new Pago({ id_suscripcion, monto, metodo_pago });
        const saved = await newPago.save();
        res.json({ ...saved.toObject(), monto: saved.monto?.toString() });
    } catch (error) {
        res.status(500).json({ message: ['Error al registrar pago'] });
    }
};

export const getPago = async (req, res) => {
    try {
        const pago = await Pago.findById(req.params.id).populate('id_suscripcion');
        if (!pago)
            return res.status(404).json({ message: ['Pago no encontrado'] });
        res.json({ ...pago.toObject(), monto: pago.monto?.toString() });
    } catch (error) {
        res.status(500).json({ message: ['Error al obtener pago'] });
    }
};
