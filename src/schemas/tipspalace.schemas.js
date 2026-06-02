import { z } from 'zod';

export const anuncioSchema = z.object({
    titulo: z.string().min(1, { error: 'Título requerido' }).max(100),
    contenido: z.string().min(1, { error: 'Contenido requerido' }),
});

export const mensajeSchema = z.object({
    id_receptor: z.string().min(24, { error: 'Receptor requerido' }),
    contenido: z.string().min(1, { error: 'Contenido del mensaje requerido' }),
});

export const suscripcionSchema = z.object({
    id_usuario: z.string().min(24, { error: 'Usuario requerido' }),
    tipo_plan: z.string().min(1, { error: 'Tipo de plan requerido' }).max(100),
    fecha_inicio: z.string({ error: 'Fecha de inicio requerida' }),
    fecha_fin: z.string({ error: 'Fecha de fin requerida' }),
});

export const pagoSchema = z.object({
    id_suscripcion: z.string().min(24, { error: 'Suscripción requerida' }),
    monto: z.number({ error: 'Monto requerido' }).positive({ error: 'El monto debe ser mayor a 0' }),
    metodo_pago: z.string().min(1, { error: 'Método de pago requerido' }).max(50),
});

export const publicidadSchema = z.object({
    nombre: z.string().min(1, { error: 'Nombre requerido' }).max(100),
    contenido: z.string().min(1, { error: 'Contenido requerido' }),
    fecha_inicio: z.string({ error: 'Fecha de inicio requerida' }),
    fecha_fin: z.string({ error: 'Fecha de fin requerida' }),
});
