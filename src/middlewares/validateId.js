import mongoose from 'mongoose';

export const validateId = (req, res, next) => {
    try {
        const { id } = req.params;
        if (!id || id.trim().length !== 24 || !/^[0-9a-fA-F]{24}$/.test(id.trim()))
            return res.status(400).json({ message: ['ID inválido o longitud inválida'] });

        const cleanId = id.trim();
        if (!mongoose.isValidObjectId(cleanId))
            return res.status(400).json({ message: ['Formato de ID no válido para MongoDB'] });

        const suspicious = [
            '000000000000000000000000', 'ffffffffffffffffffffffff',
            'deadbeefdeadbeefdeadbeef', 'cafebabecafebabecafebabe',
        ];
        if (suspicious.includes(cleanId.toLowerCase()))
            return res.status(400).json({ message: ['ID reservado o sospechoso'] });

        next();
    } catch (error) {
        return res.status(400).json({ message: ['El ID no es un ObjectId válido'] });
    }
};
