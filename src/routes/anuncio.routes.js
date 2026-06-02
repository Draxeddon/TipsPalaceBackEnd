import { Router } from 'express';
import { getAnuncios, createAnuncio, getAnuncio, updateAnuncio, deleteAnuncio } from '../controllers/anuncio.controller.js';
import { authRequired } from '../middlewares/validateToken.js';
import { isAdmin } from '../middlewares/isAdmin.js';
import { validateSchema } from '../middlewares/validateSchema.js';
import { validateId } from '../middlewares/validateId.js';
import { anuncioSchema } from '../schemas/tipspalace.schemas.js';

const router = Router();

router.get('/anuncios', authRequired, getAnuncios);
router.post('/anuncios', authRequired, isAdmin, validateSchema(anuncioSchema), createAnuncio);
router.get('/anuncios/:id', authRequired, validateId, getAnuncio);
router.put('/anuncios/:id', authRequired, isAdmin, validateId, validateSchema(anuncioSchema), updateAnuncio);
router.delete('/anuncios/:id', authRequired, isAdmin, validateId, deleteAnuncio);

export default router;
