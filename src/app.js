import express from 'express';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import { sanitizeMongoInput } from 'express-v5-mongo-sanitize';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

import authRoutes from './routes/auth.routes.js';
import anuncioRoutes from './routes/anuncio.routes.js';
import mensajeRoutes from './routes/mensaje.routes.js';
import suscripcionRoutes from './routes/suscripcion.routes.js';
import pagoRoutes from './routes/pago.routes.js';
import publicidadRoutes from './routes/publicidad.routes.js';

dotenv.config();

const app = express();

app.use((req, res, next) => {
    res.setHeader('X-Frame-Options', 'DENY');
    next();
});

app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());
app.use(sanitizeMongoInput);
app.use(cookieParser());
app.use(cors({
    origin: [process.env.BASE_URL_BACKEND, process.env.BASE_URL_FRONTEND],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type'],
    credentials: true,
}));
app.use(express.urlencoded({ extended: false }));

const scanLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: { error: ['Demasiadas peticiones, intente más tarde'] },
    standardHeaders: true,
    legacyHeaders: false,
});

app.use(scanLimiter);

app.use('/api/', authRoutes);
app.use('/api/', anuncioRoutes);
app.use('/api/', mensajeRoutes);
app.use('/api/', suscripcionRoutes);
app.use('/api/', pagoRoutes);
app.use('/api/', publicidadRoutes);

export default app;
