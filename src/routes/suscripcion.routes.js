import { Router } from 'express';
import { getSuscripciones, getMiSuscripcion, createSuscripcion, updateSuscripcion, deleteSuscripcion } from '../controllers/suscripcion.controller.js';
import { authRequired } from '../middlewares/validateToken.js';
import { isAdmin } from '../middlewares/isAdmin.js';
import { validateSchema } from '../middlewares/validateSchema.js';
import { validateId } from '../middlewares/validateId.js';
import { suscripcionSchema } from '../schemas/tipspalace.schemas.js';

const router = Router();

router.get('/suscripciones', authRequired, isAdmin, getSuscripciones);
router.get('/suscripciones/mia', authRequired, getMiSuscripcion);
router.post('/suscripciones', authRequired, isAdmin, validateSchema(suscripcionSchema), createSuscripcion);
router.put('/suscripciones/:id', authRequired, isAdmin, validateId, updateSuscripcion);
router.delete('/suscripciones/:id', authRequired, isAdmin, validateId, deleteSuscripcion);

export default router;
