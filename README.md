# AI Image Gallery

Galería de imágenes generadas por inteligencia artificial con descripciones automáticas.

## Tech Stack

- **Frontend**: React + Vite + TypeScript + TailwindCSS
- **Backend**: NestJS + TypeScript
- **Database**: Supabase (PostgreSQL)
- **AI**: Hugging Face Inference API

## Requisitos

- Node.js 18+
- npm o yarn
- Cuenta de Hugging Face (gratuita)

## Configuración

### 1. Obtener API Key de Hugging Face

1. Regístrate en [Hugging Face](https://huggingface.co)
2. Ve a [Settings > API Keys](https://huggingface.co/settings/api)
3. Crea una nueva API token
4. Copia el token (comienza con `hf_`)

### 2. Configurar Variables de Entorno

En `backend/.env`, reemplaza:

```env
HUGGINGFACE_API_KEY=hf_aqui_tu_token_real
```

**Nota**: Las variables `SUPABASE_URL` y `SUPABASE_ANON_KEY` ya están configuradas con el proyecto de Supabase.

## Ejecutar el Proyecto

### Opción 1: Un solo comando (recomendado)

```bash
npm run dev
```

O usa el script bash:

```bash
./start.sh
```

### Opción 2: Manual (terminales separadas)

```bash
# Terminal 1 - Backend
cd backend && npm run start:dev

# Terminal 2 - Frontend
cd frontend && npm run dev
```

### URLs de los servicios

- **Backend**: http://localhost:3000
- **Frontend**: http://localhost:5173

## API Endpoints

### Generar Imagen

```http
POST /ai/generate
Content-Type: application/json

{ "prompt": "tu descripción aquí" }
```

### Listar Galería

```http
GET /gallery
```

### Eliminar Imagen

```http
DELETE /gallery/:id
```

## Base de Datos

La tabla `gallery_items` contiene:

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | uuid | Identificador único |
| prompt | text | Prompt usado para generar |
| image_url | text | URL de la imagen (base64 data URI) |
| description | text | Descripción generada por IA |
| created_at | timestamp | Fecha de creación |

## Modelos de IA Utilizados

- **Generación de imágenes**: `stabilityai/stable-diffusion-xl-base-1.0`
- **Generación de descripciones**: `mistralai/Mistral-7B-Instruct-v0.2`

## Limitaciones del Free Tier

El tier gratuito de Hugging Face tiene:
- Cuota limitada de uso mensual
- Posibles tiempos de espera en primera request (cold start)
- Rate limits por hora

Para uso en producción, considera actualizar a un plan de pago.

## Estructura del Proyecto

```
├── backend/                 # NestJS API
│   ├── src/
│   │   ├── ai/             # Módulo de IA
│   │   ├── gallery/      # Módulo de galería
│   │   └── database/     # Módulo de base de datos
│   └── .env               # Variables de entorno
│
├── frontend/               # React + Vite
│   ├── src/
│   │   ├── components/    # Componentes React
│   │   ├── hooks/         # Custom hooks
│   │   ├── services/      # API client
│   │   └── types/         # TypeScript types
│   └── index.html
│
├── package.json            # Scripts para iniciar ambos proyectos
├── start.sh               # Script bash para iniciar
└── README.md
```
