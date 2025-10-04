# User Service API

## 📋 Descripción

Microservicio de gestión de usuarios y autenticación desarrollado con NestJS. Proporciona funcionalidades de registro, login y gestión de usuarios con autenticación JWT.

## 🚀 Características

- **Registro de usuarios** con validación de email y contraseña
- **Autenticación JWT** con tokens seguros
- **Encriptación de contraseñas** con bcrypt
- **Base de datos MySQL** con TypeORM
- **Documentación automática** con Swagger
- **Validación de datos** con class-validator
- **Arquitectura modular** organizada por funcionalidades

## 🏗️ Arquitectura

- **Controllers**: Manejo de peticiones HTTP (`/auth/controllers/`)
- **Services**: Lógica de negocio (`/auth/services/`, `/user/services/`)
- **Entities**: Modelos de datos (`/user/entities/`)
- **DTOs**: Validación de datos de entrada (`/auth/dto/`)
- **Guards & Strategies**: Autenticación y autorización (`/auth/`)

## 🛠️ Tecnologías

- **NestJS** - Framework principal
- **TypeORM** - ORM para base de datos
- **MySQL** - Base de datos
- **JWT** - Tokens de autenticación
- **Bcrypt** - Encriptación de contraseñas
- **Swagger** - Documentación de API

## 🚀 Instalación y Uso

### Prerrequisitos
- Node.js 20+
- Docker y Docker Compose
- MySQL 8.0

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
# docker-compose exec user-service npm run seed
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

- **Swagger UI**: http://localhost:3000/api
- **API Base URL**: http://localhost:3000

## 🔐 Endpoints Principales

### Autenticación

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/auth/register` | Registrar nuevo usuario |
| POST | `/auth/login` | Iniciar sesión |

### Ejemplos de Uso

#### Registro de Usuario
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario@ejemplo.com",
    "password": "password123"
  }'
```

#### Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario@ejemplo.com",
    "password": "password123"
  }'
```

## 📊 Base de Datos

### Usuarios de Prueba
El seeder crea automáticamente estos usuarios:

| Email | Password |
|-------|----------|
| admin@example.com | admin123 |
| user1@example.com | password1 |
| user2@example.com | password2 |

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
docker build -t user-service .

# Ejecutar contenedor
docker run -p 3000:3000 user-service
```
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
