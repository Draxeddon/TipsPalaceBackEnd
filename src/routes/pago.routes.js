import { Router } from 'express';
import { getPagos, createPago, getPago } from '../controllers/pago.controller.js';
import { authRequired } from '../middlewares/validateToken.js';
import { isAdmin } from '../middlewares/isAdmin.js';
import { validateSchema } from '../middlewares/validateSchema.js';
import { validateId } from '../middlewares/validateId.js';
import { pagoSchema } from '../schemas/tipspalace.schemas.js';

const router = Router();

router.get('/pagos', authRequired, isAdmin, getPagos);
router.get('/pagos/:id', authRequired, isAdmin, validateId, getPago);
router.post('/pagos', authRequired, validateSchema(pagoSchema), createPago);

export default router;
