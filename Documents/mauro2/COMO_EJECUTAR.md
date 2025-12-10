# 🚀 Guía Rápida de Ejecución

## ⚠️ IMPORTANTE: Después de instalar Node.js

Debes **cerrar y volver a abrir** PowerShell/CMD para que Node.js esté disponible.

## Pasos para ejecutar:

### Paso 1: Verificar instalación de Node
Abre una **nueva** ventana de PowerShell o CMD y ejecuta:
```bash
node --version
npm --version
```

Deberías ver algo como:
```
v18.x.x
9.x.x
```

### Paso 2: Instalar dependencias
```bash
cd "c:\Users\juand\OneDrive\Documentos\Programacion\ProyectoPOO\POO2025\Documents\mauro2\backend"
npm install
```

Verás que instala: express, cors, sqlite3

### Paso 3: Iniciar el servidor
```bash
npm start
```

O simplemente:
```bash
node server.js
```

Verás:
```
✅ Base de datos conectada correctamente
✅ Tabla usuarios lista
✅ Tabla instituciones lista
✅ Tabla secretarias lista
✅ Tabla membresias lista
✅ Usuarios de ejemplo insertados
✅ Instituciones de ejemplo insertadas
✅ Secretarías de ejemplo insertadas

✅ Servidor corriendo en http://localhost:8080
📁 Frontend disponible en http://localhost:8080/modulos/modulo1.html
```

### Paso 4: Abrir en el navegador

Ve a: **http://localhost:8080/modulos/modulo1.html**

## ✅ Qué puedes hacer:

1. **Seleccionar usuario, institución y secretaría** → Click "Guardar Información"
2. **Seleccionar tipo de membresía** → Click "Confirmar Membresía"
3. **Consultar Vigencia** → Muestra modal con detalles
4. **Ver Todas las Membresías** → Muestra tabla completa
5. **Eliminar membresías** desde la tabla

## 📊 Ver la base de datos

La base de datos se crea automáticamente en:
```
backend/gestion_membresias.db
```

Puedes abrirla con SQLite Browser o cualquier cliente SQLite.

## 🐛 Solución de problemas

### Error "npm no se reconoce"
- Cierra PowerShell/CMD completamente
- Abre una NUEVA ventana
- Intenta de nuevo

### El servidor no arranca
- Verifica que el puerto 8080 esté libre
- Cierra cualquier otro servidor que esté corriendo

### No carga los datos
- Verifica que el servidor esté corriendo
- Abre la consola del navegador (F12) para ver errores
- Verifica que la URL sea exactamente: http://localhost:8080/modulos/modulo1.html
