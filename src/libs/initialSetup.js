import Role from '../models/role.model.js';
import User from '../models/user.model.js';
import Anuncio from '../models/anuncio.model.js';
import bcryptjs from 'bcryptjs';
import dotenv from 'dotenv';
import { connectDB } from '../db.js';
import { fileURLToPath } from 'url';

export const initializeSetup = async (connectToDB = true) => {
    try {
        dotenv.config();
        if (connectToDB) await connectDB();

        const roleAdmin = process.env.SETUP_ROLE_ADMIN;
        const roleUser = process.env.SETUP_ROLE_USER;

        const countRoles = await Role.estimatedDocumentCount();
        if (countRoles === 0) {
            console.log('Creando Roles');
            await Promise.all([
                new Role({ role: roleUser }).save(),
                new Role({ role: roleAdmin }).save(),
            ]);
        }

        const setupAdminUsername = process.env.SETUP_ADMIN_USERNAME;
        const setupPwd = process.env.SETUP_ADMIN_PWD;
        const setupEmail = process.env.SETUP_ADMIN_EMAIL;

        let userAdmin = await User.findOne({ username: setupAdminUsername });
        if (userAdmin === null) {
            console.log('Creando usuario Admin');
            const roleAdminDB = await Role.findOne({ role: roleAdmin });
            const passwordAdmin = await bcryptjs.hash(setupPwd, 10);
            const newUserAdmin = new User({
                username: setupAdminUsername,
                email: setupEmail,
                password: passwordAdmin,
                fechaNacimiento: new Date('1990-01-01'),
                role: roleAdminDB,
            });
            userAdmin = await newUserAdmin.save();
            console.log('Roles y usuario Admin inicializados');
        }

        const anunciosCount = await Anuncio.estimatedDocumentCount();
        if (anunciosCount === 0 && userAdmin) {
            console.log('Creando anuncios y tips de ejemplo');
            const sampleAnuncios = [
                {
                    titulo: 'Tip del día: Manchester United vs Liverpool',
                    contenido: 'Recomendamos apostar al over 2.5 goles. Ambos equipos vienen con ataque activo y partidos recientes con muchos goles.',
                },
                {
                    titulo: 'Consejo VIP: probabilidad de córners',
                    contenido: 'En el duelo de hoy, se espera más de 9 córners totales. El último cruce entre estos equipos tuvo 12 y 11 córners.',
                },
                {
                    titulo: 'Anuncio exclusivo: plan VIP',
                    contenido: 'Activa tu suscripción VIP y recibe análisis en vivo, estadísticas por minuto y tips personalizados cada semana.',
                },
                {
                    titulo: 'Tip rápido: apuesta segura',
                    contenido: 'Hoy el favorito tiene ventaja clara en localía. Una apuesta a su victoria simple tiene buen valor con baja volatilidad.',
                },
            ];

            await Promise.all(sampleAnuncios.map((anuncio) =>
                new Anuncio({
                    ...anuncio,
                    id_usuario: userAdmin._id,
                }).save()
            ));
        }
    } catch (error) {
        console.log(error);
        console.log('Error al inicializar roles, usuario o anuncios');
    }
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    await initializeSetup(true);
}
