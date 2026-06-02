import app from './app.js';
import { connectDB } from './db.js';
import { initializeSetup } from './libs/initialSetup.js';
import dotenv from 'dotenv';

dotenv.config();

await connectDB();
await initializeSetup(false);

const PORT = process.env.PORT || 4000;
const server = app.listen(PORT, () => {
    console.log(`Servidor TipsPalace corriendo en el puerto ${PORT}`);
});

server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
        console.error(`Error: el puerto ${PORT} ya está en uso. Cambia PORT en el archivo .env o detén el proceso que está usando ese puerto.`);
    } else {
        console.error('Error al iniciar el servidor:', error);
    }
    process.exit(1);
});
