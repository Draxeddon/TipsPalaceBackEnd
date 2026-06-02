import { z } from 'zod';

export const registerSchema = z.object({
    username: z.string().min(5, { error: 'El nombre de usuario debe tener al menos 5 caracteres' }),
    email: z.email({
        error: (e) => e.input === undefined ? 'Email es requerido' : 'Formato de email incorrecto'
    }),
    password: z.string().min(6, { error: 'La contraseña debe tener al menos 6 caracteres' }),
    fechaNacimiento: z.string({ error: 'Fecha de nacimiento requerida' }),
});

export const loginSchema = z.object({
    email: z.email({
        error: (e) => e.input === undefined ? 'Email es requerido' : 'Formato de email incorrecto'
    }),
    password: z.string().min(6, { error: 'La contraseña debe tener al menos 6 caracteres' }),
});
