import { Router } from 'express';
import { getPublicidades, createPublicidad, getPublicidad, updatePublicidad, deletePublicidad } from '../controllers/publicidad.controller.js';
import { authRequired } from '../middlewares/validateToken.js';
import { isAdmin } from '../middlewares/isAdmin.js';
import { validateSchema } from '../middlewares/validateSchema.js';
import { validateId } from '../middlewares/validateId.js';
import { publicidadSchema } from '../schemas/tipspalace.schemas.js';

const router = Router();

router.get('/publicidad', getPublicidades);
router.post('/publicidad', authRequired, isAdmin, validateSchema(publicidadSchema), createPublicidad);
router.get('/publicidad/:id', validateId, getPublicidad);
router.put('/publicidad/:id', authRequired, isAdmin, validateId, validateSchema(publicidadSchema), updatePublicidad);
router.delete('/publicidad/:id', authRequired, isAdmin, validateId, deletePublicidad);

export default router;
