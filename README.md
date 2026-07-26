# VetCare API

API REST para plataforma veterinaria de gestión de citas y consultas.  
Proyecto base del curso de Backend II — Coderhouse.

## Temática

Plataforma que permite gestionar citas/consultas veterinarias para mascotas.  
En esta etapa inicial se establece la arquitectura base con los recursos `events` (citas/consultas) y `sessions` (sesiones de usuario), sentando las bases para futuras entregas con autenticación, roles, notificaciones y más.

## Tecnologías

- Node.js
- Express
- dotenv
- ESM (módulos nativos de ECMAScript)

## Instalación

```bash
git clone <repo-url>
cd vetcare-api
npm install
```

## Configuración de variables de entorno

Crear un archivo `.env` en la raíz del proyecto basado en `.env.example`:

```env
PORT=3000
NODE_ENV=development
MONGO_URL=mongodb://localhost:27017/vetcare
JWT_SECRET=your_jwt_secret
```

## Cómo ejecutar

```bash
# Modo producción
npm start

# Modo desarrollo con recarga automática
npm run dev
```

## Estructura de carpetas

```
vetcare-api/
├── src/
│   ├── app.js                # Configura Express (no levanta el servidor)
│   ├── server.js             # Levanta el servidor
│   ├── config/               # Configuración general
│   ├── routes/               # Definición de rutas
│   │   ├── events.router.js
│   │   └── sessions.router.js
│   ├── controllers/          # Controladores (lógica de respuesta)
│   │   ├── events.controller.js
│   │   └── sessions.controller.js
│   ├── services/             # Lógica de negocio
│   ├── repositories/         # Acceso a datos
│   ├── dao/                  # Data Access Objects
│   ├── models/               # Modelos de datos
│   │   ├── User.js
│   │   └── Event.js
│   ├── middlewares/          # Middlewares personalizados
│   └── utils/                # Utilidades
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Rutas disponibles

| Método | Ruta              | Descripción                          |
|--------|-------------------|--------------------------------------|
| GET    | `/api/health`     | Verifica que el servidor está activo |
| GET    | `/api/events`     | Obtiene lista de citas/consultas     |
| GET    | `/api/sessions`   | Ruta base para sesiones              |
