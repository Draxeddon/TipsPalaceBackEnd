import { Router } from 'express';
import { getMensajes, getConversacion, sendMensaje, deleteMensaje } from '../controllers/mensaje.controller.js';
import { authRequired } from '../middlewares/validateToken.js';
import { validateSchema } from '../middlewares/validateSchema.js';
import { validateId } from '../middlewares/validateId.js';
import { mensajeSchema } from '../schemas/tipspalace.schemas.js';

const router = Router();

router.get('/mensajes', authRequired, getMensajes);
router.get('/mensajes/:id', authRequired, validateId, getConversacion);
router.post('/mensajes', authRequired, validateSchema(mensajeSchema), sendMensaje);
router.delete('/mensajes/:id', authRequired, validateId, deleteMensaje);

export default router;
