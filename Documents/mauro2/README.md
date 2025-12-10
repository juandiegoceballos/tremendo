# Sistema de Gestión de Membresías Educativas

## 🚀 Requisitos Previos

1. **Node.js** (versión 14 o superior)
   - Descarga desde: https://nodejs.org/
   - Verifica la instalación: `node --version`

## 📦 Instalación

### 1. Instalar dependencias del backend

```bash
cd backend
npm install
```

## ▶️ Ejecución

### Opción 1: Inicio rápido con script

```bash
# Doble clic en:
iniciar_servidor.bat
```

### Opción 2: Inicio manual

```bash
cd backend
npm start
```

El servidor se iniciará en: **http://localhost:8080**

## 🧪 Probar la Aplicación

1. Una vez el servidor esté corriendo, abre tu navegador
2. Ve a: **http://localhost:8080/modulos/modulo1.html**
3. O navega a la carpeta `frontend/modulos/` y abre `modulo1.html`

## 📊 Base de Datos

- **Motor**: SQLite3
- **Archivo**: `backend/gestion_membresias.db`
- **Tablas**:
  - usuarios
  - instituciones
  - secretarias
  - membresias

Los datos de ejemplo se crean automáticamente al iniciar el servidor por primera vez.

## 🔌 API Endpoints

### Usuarios
- `GET /api/usuarios` - Obtener todos los usuarios
- `POST /api/usuarios` - Crear nuevo usuario

### Instituciones
- `GET /api/instituciones` - Obtener todas las instituciones
- `POST /api/instituciones` - Crear nueva institución

### Secretarías
- `GET /api/secretarias` - Obtener todas las secretarías
- `POST /api/secretarias` - Crear nueva secretaría

### Membresías
- `GET /api/membresias` - Obtener todas las membresías
- `POST /api/membresias` - Crear nueva membresía
- `GET /api/membresias/usuario/:id` - Obtener membresías de un usuario
- `DELETE /api/membresias/:id` - Eliminar membresía
- `PATCH /api/membresias/:id/estado` - Actualizar estado

## 🎨 Frontend

El frontend está en la carpeta `frontend/modulos/` y se conecta automáticamente al backend usando fetch API.

### Características:
- ✅ Gestión de membresías (crear, consultar, eliminar)
- ✅ Validación de vigencia automática
- ✅ Cálculo de días restantes
- ✅ Interfaz con tema oscuro
- ✅ Responsive design

## 🛠️ Desarrollo

Para desarrollo con auto-reload:

```bash
cd backend
npm run dev
```

## ❓ Solución de Problemas

### El servidor no inicia
1. Verifica que Node.js esté instalado: `node --version`
2. Verifica que las dependencias estén instaladas: `npm install`
3. Revisa que el puerto 8080 esté disponible

### Error de CORS
El servidor ya tiene CORS habilitado. Si persiste el error, verifica que estés accediendo desde `http://localhost:8080`

### La base de datos no se crea
1. Verifica permisos de escritura en la carpeta `backend`
2. Elimina el archivo `gestion_membresias.db` y reinicia el servidor

## 📝 Datos de Prueba

El sistema incluye datos de ejemplo:
- 4 usuarios
- 4 instituciones educativas
- 4 secretarías de educación

## 🎯 Tipos de Membresía

- **Gratuita**: 30 días de vigencia
- **Institucional**: 180 días de vigencia  
- **Premium**: 365 días de vigencia

## 📧 Contacto

Para soporte o preguntas sobre el sistema, contacta al administrador.
