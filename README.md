# Prueba Técnica - Microservicios Backend

## 📋 Descripción del Proyecto

Sistema de microservicios desarrollado con NestJS que incluye gestión de usuarios y tareas. Arquitectura modular con autenticación JWT y base de datos MySQL.

## 🏗️ Arquitectura

### Microservicios

1. **User Service** (Puerto 3000)
   - Registro y autenticación de usuarios
   - Generación de tokens JWT
   - Gestión de usuarios

2. **Task Service** (Puerto 3001)
   - CRUD completo de tareas
   - Autenticación JWT requerida
   - Tareas asociadas a usuarios específicos

### Base de Datos
- **User DB** (Puerto 3307): Base de datos de usuarios
- **Task DB** (Puerto 3308): Base de datos de tareas

## 🚀 Inicio Rápido

### Prerrequisitos
- Docker y Docker Compose
- Node.js 20+ (para desarrollo local)
- Make (opcional, pero recomendado para comandos simplificados)

### Instalación

```bash
# 1. Clonar el repositorio
git clone <repository-url>
cd backend

# 2. Iniciar todos los servicios
make up
# O usando docker-compose directamente:
# docker-compose up -d

# 3. Ejecutar migraciones y seeders
make migrate
make seed

# 4. Verificar que los servicios estén ejecutándose
docker-compose ps
```

### Verificar Instalación

```bash
# Verificar User Service
curl http://localhost:3000

# Verificar Task Service
curl http://localhost:3001
```

## 📚 Documentación API

Una vez iniciados los servicios, accede a:

- **User Service Swagger**: http://localhost:3000/api
- **Task Service Swagger**: http://localhost:3001/api

## 🔐 Flujo de Autenticación

### 1. Registro de Usuario
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### 3. Usar Token para Tareas
```bash
# Crear tarea (usar el token obtenido en login)
curl -X POST http://localhost:3001/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <jwt-token>" \
  -d '{
    "title": "Mi primera tarea",
    "description": "Descripción de la tarea",
    "status": "pending"
  }'
```

## 👥 Usuarios de Prueba

El sistema incluye usuarios preconfigurados:

| Email | Password | Rol |
|-------|----------|-----|
| admin@example.com | admin123 | Admin |
| user1@example.com | password1 | Usuario |
| user2@example.com | password2 | Usuario |

## 🛠️ Tecnologías Utilizadas

### Backend
- **NestJS** - Framework principal
- **TypeScript** - Lenguaje de programación
- **TypeORM** - ORM para base de datos
- **MySQL** - Base de datos
- **JWT** - Autenticación
- **Bcrypt** - Encriptación de contraseñas
- **Swagger** - Documentación de API
- **Class Validator** - Validación de datos

### DevOps
- **Docker** - Contenedorización
- **Docker Compose** - Orquestación de servicios
- **Makefile** - Automatización de comandos comunes

## 🔧 Makefile - Comandos Simplificados

El proyecto incluye un `Makefile` que automatiza las tareas más comunes:

```bash
# Ver todos los comandos disponibles
make help
```

### Comandos Principales:
- `make up` - Inicia todos los servicios
- `make down` - Detiene todos los servicios  
- `make build` - Construye las imágenes Docker
- `make migrate` - Ejecuta migraciones en ambos servicios
- `make seed` - Ejecuta seeders en ambos servicios
- `make test` - Ejecuta tests en ambos servicios
- `make lint` - Ejecuta linting en ambos servicios
- `make clean` - Limpia contenedores y volúmenes

### Ventajas del Makefile:
✅ **Comandos más cortos** y fáciles de recordar  
✅ **Ejecuta acciones en ambos servicios** automáticamente  
✅ **Consistencia** en el equipo de desarrollo  
✅ **Documentación integrada** con `make help`

## 📁 Estructura del Proyecto

```
backend/
├── docker-compose.yml          # Configuración de servicios
├── user-service/              # Microservicio de usuarios
│   ├── src/
│   │   ├── auth/
│   │   │   ├── controllers/   # Controladores de autenticación
│   │   │   ├── services/      # Servicios de autenticación
│   │   │   └── dto/           # DTOs de autenticación
│   │   └── user/
│   │       ├── services/      # Servicios de usuario
│   │       └── entities/      # Entidades de usuario
│   └── README.md
└── task-service/              # Microservicio de tareas
    ├── src/
    │   └── task/
    │       ├── controllers/   # Controladores de tareas
    │       ├── services/      # Servicios de tareas
    │       ├── entities/      # Entidades de tareas
    │       └── dto/           # DTOs de tareas
    └── README.md
```

## 🔧 Comandos Útiles

### Makefile (Recomendado)
```bash
# Ver todos los comandos disponibles
make help

# Iniciar servicios
make up

# Parar servicios
make down

# Construir servicios
make build

# Ejecutar migraciones
make migrate

# Ejecutar seeders
make seed

# Ejecutar tests
make test

# Ejecutar linting
make lint

# Limpiar contenedores y volúmenes
make clean
```

### Docker (Comandos directos)
```bash
# Iniciar servicios
docker-compose up -d

# Ver logs
docker-compose logs -f

# Parar servicios
docker-compose down

# Reconstruir servicios
docker-compose build --no-cache

# Ver estado de contenedores
docker-compose ps
```

### Desarrollo
```bash
# Ejecutar todos los seeders (ambos servicios)
make seed

# Ejecutar seeders individuales
docker-compose exec user-service npm run seed
docker-compose exec task-service npm run seed

# Ejecutar tests
make test

# Ejecutar linting
make lint

# Acceder a contenedor
docker-compose exec user-service bash
```

### Base de Datos
```bash
# Conectar a user database
docker-compose exec user-db mysql -u root -p userdb

# Conectar a task database
docker-compose exec task-db mysql -u root -p taskdb
```

## 🧪 Testing

### Pruebas Unitarias

El proyecto incluye pruebas unitarias completas para todos los servicios:

```bash
# Ejecutar todas las pruebas
make test

# Ejecutar solo pruebas unitarias  
make test-unit

# Ejecutar pruebas end-to-end
make test-e2e

# Ejecutar pruebas con cobertura de código
make test-cov

# Ejecutar pruebas en modo watch
make test-watch
```

#### Cobertura de Pruebas

**User Service**:
- ✅ AuthService: Validación de usuarios y login
- ✅ AuthController: Endpoints de registro y autenticación
- ✅ UserService: CRUD de usuarios
- Cobertura: ~47% statements, ~44% branches

**Task Service**:
- ✅ TaskService: CRUD de tareas con filtrado por usuario
- ✅ TaskController: Endpoints protegidos con JWT
- Cobertura: ~49% statements, ~40% branches

### Flujo de Prueba Manual de API

1. **Registrar usuario**:
   - POST http://localhost:3000/auth/register

2. **Hacer login**:
   - POST http://localhost:3000/auth/login
   - Copiar el `access_token`

3. **Crear tarea**:
   - POST http://localhost:3001/tasks
   - Header: `Authorization: Bearer <access_token>`

4. **Obtener tareas**:
   - GET http://localhost:3001/tasks
   - Header: `Authorization: Bearer <access_token>`

## 🐛 Solución de Problemas

### Problemas Comunes

1. **Puerto ocupado**:
   ```bash
   # Verificar puertos en uso
   netstat -tulpn | grep :3000
   ```

2. **Contenedores no inician**:
   ```bash
   # Ver logs de error
   docker-compose logs
   ```

3. **Base de datos no conecta**:
   ```bash
   # Verificar estado de contenedores
   docker-compose ps
   ```

### Logs y Debugging
```bash
# Ver logs de servicio específico
docker-compose logs user-service
docker-compose logs task-service

# Seguir logs en tiempo real
docker-compose logs -f user-service
```

## 📈 Escalabilidad

El proyecto está diseñado para ser escalable:

- **Microservicios independientes** que pueden escalarse por separado
- **Bases de datos separadas** por servicio
- **Autenticación stateless** con JWT
- **Arquitectura modular** dentro de cada servicio

## 🔒 Seguridad

- **Contraseñas encriptadas** con bcrypt
- **Autenticación JWT** para todos los endpoints de tareas
- **Validación de datos** en todos los inputs
- **Separación de responsabilidades** por microservicio

---

Para más detalles específicos de cada servicio, consulta sus respectivos README:
- [User Service README](./user-service/README.md)
- [Task Service README](./task-service/README.md)