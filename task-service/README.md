# Task Service API

## 📋 Descripción

Microservicio de gestión de tareas desarrollado con NestJS. Permite crear, leer, actualizar y eliminar tareas de forma segura con autenticación JWT. Cada usuario puede gestionar sus tareas de forma independiente.

## 🚀 Características

- **CRUD completo de tareas** (Crear, Leer, Actualizar, Eliminar)
- **Autenticación JWT** requerida para todos los endpoints
- **Filtrado por usuario** - cada usuario solo ve sus propias tareas
- **Base de datos MySQL** con TypeORM
- **Documentación automática** con Swagger
- **Validación de datos** con class-validator
- **Arquitectura modular** organizada por funcionalidades

## 🏗️ Arquitectura

- **Controllers**: Manejo de peticiones HTTP (`/task/controllers/`)
- **Services**: Lógica de negocio (`/task/services/`)
- **Entities**: Modelos de datos (`/task/entities/`)
- **DTOs**: Validación de datos de entrada (`/task/dto/`)
- **Guards**: Autenticación JWT (`/auth/`)

## 🛠️ Tecnologías

- **NestJS** - Framework principal
- **TypeORM** - ORM para base de datos
- **MySQL** - Base de datos
- **JWT** - Tokens de autenticación
- **Swagger** - Documentación de API
- **Class Validator** - Validación de datos

## 🚀 Instalación y Uso

### Prerrequisitos
- Node.js 20+
- Docker y Docker Compose
- MySQL 8.0
- **JWT Token del User Service** (para autenticación)

### Instalación con Docker (Recomendado)

```bash
# 1. Clonar el repositorio
git clone <repository-url>
cd backend

# 2. Iniciar todos los servicios
make up

# 3. Ejecutar migraciones y seeders
make migrate
make seed

# O comandos individuales:
# docker-compose up -d
# docker-compose exec task-service npm run seed
```

### Instalación Local

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno
cp .env.example .env

# 3. Ejecutar migraciones
npm run migration:run

# 4. Ejecutar seeders
npm run seed

# 5. Iniciar en modo desarrollo
npm run start:dev
```

## 📚 Documentación API

Una vez que el servicio esté ejecutándose, puedes acceder a:

- **Swagger UI**: http://localhost:3001/api
- **API Base URL**: http://localhost:3001

## 🔐 Autenticación Requerida

**IMPORTANTE**: Todos los endpoints requieren autenticación JWT. Primero debes:

1. Registrarte/iniciar sesión en el User Service (puerto 3000)
2. Obtener el token JWT
3. Usar el token en Swagger haciendo clic en "Authorize" o en los headers:

```bash
Authorization: Bearer <tu-jwt-token>
```

## 📝 Endpoints Principales

### Gestión de Tareas

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/tasks` | Obtener todas las tareas del usuario |
| POST | `/tasks` | Crear nueva tarea |
| PUT | `/tasks/:id` | Actualizar tarea específica |
| DELETE | `/tasks/:id` | Eliminar tarea específica |

### Ejemplos de Uso

#### 1. Obtener Token JWT (User Service)
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123"
  }'
```

#### 2. Crear Tarea
```bash
curl -X POST http://localhost:3001/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <tu-jwt-token>" \
  -d '{
    "title": "Mi primera tarea",
    "description": "Descripción de la tarea",
    "status": "pending"
  }'
```

#### 3. Obtener Todas las Tareas
```bash
curl -X GET http://localhost:3001/tasks \
  -H "Authorization: Bearer <tu-jwt-token>"
```

#### 4. Actualizar Tarea
```bash
curl -X PUT http://localhost:3001/tasks/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <tu-jwt-token>" \
  -d '{
    "title": "Tarea actualizada",
    "status": "completed"
  }'
```

## 📊 Modelo de Datos

### Task Entity
```typescript
{
  id: number;           // ID único de la tarea
  title: string;        // Título de la tarea (requerido)
  description?: string; // Descripción opcional
  status?: string;      // Estado: 'pending', 'in-progress', 'completed'
  userId: number;       // ID del usuario propietario
  createdAt: Date;      // Fecha de creación
  updatedAt: Date;      // Fecha de última actualización
}
```

## 🔧 Scripts Disponibles

### Makefile (desde la carpeta backend/)
```bash
make help     # Ver todos los comandos
make up       # Iniciar servicios
make down     # Parar servicios
make build    # Construir servicios
make migrate  # Ejecutar migraciones
make seed     # Ejecutar seeders
make test     # Ejecutar tests
make lint     # Ejecutar linting
make clean    # Limpiar contenedores
```

### NPM Scripts (desarrollo local)
```bash
npm run start:dev      # Modo desarrollo
npm run start:prod     # Modo producción
npm run build          # Compilar proyecto
npm run migration:run  # Ejecutar migraciones
npm run seed          # Ejecutar seeders
npm run test          # Ejecutar tests
```

## 🐳 Docker

```bash
# Construir imagen
docker build -t task-service .

# Ejecutar contenedor
docker run -p 3001:3001 task-service
```

## 🔗 Integración con User Service

Este servicio trabaja en conjunto con el User Service:

1. **User Service** (puerto 3000): Maneja autenticación y usuarios
2. **Task Service** (puerto 3001): Maneja tareas (requiere autenticación del User Service)

### Flujo de Trabajo
1. Registro/Login en User Service → Obtener JWT Token
2. Usar JWT Token para acceder a Task Service
3. Gestionar tareas de forma segura
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
