# Backend API - LosDelFuegoo

API REST en Node.js con Express y TypeScript. Seguridad con Helmet y CORS. Validaciones con Zod. Arquitectura por capas: rutas → controladores → servicios → modelos, con middlewares separados para validación y manejo de errores.

## Stack
- Node.js + Express (TypeScript)
- Seguridad: Helmet, CORS
- Validación: Zod
- Dev tooling: ts-node-dev, TypeScript estricto

## Estructura del proyecto
```
/home/guille/Documentos/trabajo/LosDelFuegoo
├─ api/
│  ├─ package.json
│  ├─ tsconfig.json
│  └─ src/
│     ├─ index.ts                 # Entrypoint del servidor
│     ├─ app.ts                   # Configuración de la app Express
│     ├─ config/
│     │  └─ firebase.ts           # Inicialización de Firebase Admin + Storage
│     ├─ middleware/
│     │  ├─ errorHandler.ts       # Manejo centralizado de errores
│     │  ├─ responseFormatter.ts  # res.success({}) y contrato de respuesta
│     │  └─ validateRequest.ts    # Validación con Zod para request body
│     ├─ types/
│     │  ├─ etiqueta.ts           # Tipos de dominio
│     │  └─ articulo.ts           # Tipos de dominio
│     ├─ schemas/
│     │  └─ etiqueta.schema.ts    # Esquemas Zod (create/update)
│     ├─ models/
│     │  ├─ etiqueta.model.ts     # Modelo in-memory
│     │  └─ articulo.model.ts     # Modelo in-memory
│     ├─ services/
│     │  ├─ etiquetas.service.ts  # Clase servicio etiquetas
│     │  └─ articulos.service.ts  # Clase servicio artículos
│     ├─ controllers/
│     │  ├─ etiquetas.controller.ts  # Clase controlador etiquetas
│     │  └─ articulos.controller.ts  # Clase controlador artículos
│     └─ routes/
│        ├─ etiquetas.routes.ts   # Rutas etiquetas
│        └─ articulos.routes.ts   # Rutas artículos
└─ README.md
```

## Variables de entorno (.env)
En `api/` crear archivo `.env` con:
```
PORT=4000

# Firebase Service Account (opción recomendada)
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
# Usar \n para saltos de línea en la clave privada
FIREBASE_PRIVATE_KEY=

# Nombre del bucket (p.ej. my-project.appspot.com)
FIREBASE_STORAGE_BUCKET=
```

Si no defines las credenciales, el proyecto intentará usar Application Default Credentials (ADC) si existen en el entorno.

## Ejecución
1) Instalar dependencias del backend:
```bash
cd api
npm install
```

2) Desarrollo (watch):
```bash
npm run dev
```
- Levanta en `http://localhost:4000` (por defecto).

3) Build y producción:
```bash
npm run build
npm start
```

## Configuración
- Puerto: variable `PORT` (por defecto `4000`).
- CORS: en `api/src/app.ts`.
- JSON body parser: habilitado por defecto.
- Firebase: config en `api/src/config/firebase.ts`.

## Formato de respuesta unificado
- Éxito: `{ success:true, data, message }`
- Error: `{ success:false, data, message }`

## Rutas actuales
Base: `http://localhost:4000`

- GET `/health`
  - 200 → `{"success":true,"data":{"status":"ok"},"message":"Health check"}`

- Etiquetas (`/etiquetas`)
  - GET `/etiquetas`
  - POST `/etiquetas`
  - GET `/etiquetas/:id`
  - PATCH `/etiquetas/:id`

- Artículos (`/articulos`)
  - GET `/articulos` → lista todos los artículos
  - GET `/articulos/:id` → obtiene un artículo por id

## Notas sobre imágenes (Firebase Storage)
- Ya está inicializado `firebase-admin` con Storage en `config/firebase.ts`.
- En el servicio `articulos.service.ts` existe `uploadImage(...)` como helper para futuras rutas de subida.
- Cuando implementemos POST/PUT con imagen, se deberá recibir archivo (multipart), subirlo y guardar `{ name, url }` en el campo `imagen` del `Articulo`.
