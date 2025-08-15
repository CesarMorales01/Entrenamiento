import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [
        laravel({
            input: 'resources/js/app.jsx',
            refresh: true,
        }),
        react(),
    ],
    server: {
    host: '0.0.0.0', // Para que sea accesible desde la red
    port: 5173,
    cors: true, // Permite todas las solicitudes CORS durante el desarrollo
    // Si necesitas configuraciones más específicas:
    // cors: {
    //   origin: 'http://192.168.1.36:8000', // Permite solo este origen
    //   methods: ['GET', 'POST', 'PUT', 'DELETE'],
    //   allowedHeaders: ['Content-Type', 'Authorization'],
    // },
  },
});
