# 🚀 Instrucciones para Ejecutar PractiCRUD

## Requisitos Previos

- **Node.js**: Versión 18+ (recomendado 20+)
- **PostgreSQL**: Base de datos configurada
- **Git**: Para clonar repositorios (opcional)

## 🔧 Configuración Inicial

### 1. Backend (API NestJS)

```bash
# Navegar al directorio del backend
cd PractiCRUD

# Instalar dependencias (si no están instaladas)
npm install

# Configurar variables de entorno
# Crear archivo .env basado en env.example
cp env.example .env

# Configurar la base de datos PostgreSQL en el archivo .env
# DATABASE_URL=postgresql://usuario:contraseña@localhost:5432/practicrud

# Ejecutar migraciones
npm run migration:run

# Iniciar el servidor backend
npm run start:dev
```

El backend estará disponible en: `http://localhost:3000`
Documentación Swagger: `http://localhost:3000/api`

### 2. Frontend (React + Vite)

```bash
# Navegar al directorio del frontend
cd practicrud-frontend

# Instalar dependencias (si no están instaladas)
npm install

# Iniciar el servidor frontend
npm run dev
```

El frontend estará disponible en: `http://localhost:5173`

## 🏃‍♂️ Ejecución Simultánea

### Opción 1: Terminales Separadas

1. **Terminal 1 (Backend)**:
   ```bash
   cd PractiCRUD
   npm run start:dev
   ```

2. **Terminal 2 (Frontend)**:
   ```bash
   cd practicrud-frontend
   npm run dev
   ```

### Opción 2: Usando Concurrently (Recomendado)

Puedes instalar `concurrently` para ejecutar ambos proyectos desde una sola terminal:

```bash
# Instalar concurrently globalmente
npm install -g concurrently

# Desde el directorio padre que contiene ambas carpetas
concurrently "cd PractiCRUD && npm run start:dev" "cd practicrud-frontend && npm run dev"
```

## 🔐 Credenciales de Prueba

Para probar la aplicación, necesitarás crear un usuario primero. Puedes usar la documentación de Swagger o hacer una petición POST directa:

```bash
# Crear usuario de prueba
curl -X POST http://localhost:3000/api/v1/usuarios \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Admin",
    "apellido": "Usuario",
    "email": "admin@practicrud.com",
    "password": "Admin123!"
  }'
```

Luego usar estas credenciales en el frontend:
- **Email**: admin@practicrud.com
- **Password**: Admin123!

## 🌐 URLs Importantes

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000/api/v1
- **Swagger Docs**: http://localhost:3000/api
- **Login**: http://localhost:5173/login
- **Dashboard**: http://localhost:5173/dashboard

## 🛠️ Funcionalidades Disponibles

### Frontend
- ✅ **Login** con validación
- ✅ **Dashboard** con lista de usuarios
- ✅ **Crear Usuario** con formulario validado
- ✅ **Ver Detalles** de usuario en modal
- ✅ **Editar Usuario** con formulario pre-poblado
- ✅ **Eliminar Usuario** con confirmación
- ✅ **Logout** y gestión de sesión
- ✅ **Rutas protegidas** con JWT
- ✅ **UI Responsiva** con Tailwind CSS

### Backend
- ✅ **Autenticación JWT**
- ✅ **CRUD Completo** de usuarios
- ✅ **Validación** de datos con DTOs
- ✅ **Base de datos** PostgreSQL con TypeORM
- ✅ **Documentación** Swagger automática
- ✅ **Migraciones** de base de datos

## 🔍 Verificación de Funcionamiento

1. **Backend funcionando**: Visita http://localhost:3000/api/v1/auth/admin/test
2. **Frontend funcionando**: Visita http://localhost:5173
3. **Base de datos conectada**: El backend debe iniciar sin errores
4. **CORS configurado**: El frontend debe poder hacer peticiones al backend

## 🐛 Troubleshooting

### Problemas Comunes

1. **Puerto 3000 ocupado**:
   ```bash
   # Encontrar proceso que usa el puerto
   netstat -ano | findstr :3000
   # Terminar proceso
   taskkill /PID <PID_NUMBER> /F
   ```

2. **Puerto 5173 ocupado**:
   ```bash
   # Vite automáticamente usará el siguiente puerto disponible
   # O especificar un puerto diferente
   npm run dev -- --port 3001
   ```

3. **Error de CORS**:
   - Verificar que el backend tenga CORS habilitado para `http://localhost:5173`
   - Reiniciar ambos servidores

4. **Error de conexión a base de datos**:
   - Verificar que PostgreSQL esté ejecutándose
   - Verificar credenciales en el archivo `.env`
   - Ejecutar migraciones: `npm run migration:run`

5. **Token expirado**:
   - El frontend redirigirá automáticamente al login
   - Limpiar localStorage si es necesario

### Logs Útiles

- **Backend logs**: Se muestran en la terminal donde se ejecuta `npm run start:dev`
- **Frontend logs**: Abrir DevTools del navegador (F12) → Console
- **Network errors**: DevTools → Network tab

## 📝 Próximos Pasos

- [ ] Configurar variables de entorno para producción
- [ ] Implementar tests unitarios y e2e
- [ ] Configurar CI/CD pipeline
- [ ] Optimizar build para producción
- [ ] Implementar paginación en la tabla de usuarios
- [ ] Agregar filtros y búsqueda avanzada
- [ ] Implementar roles y permisos

---

¡Todo listo para desarrollar! 🎉

Si encuentras algún problema, revisa la documentación en los archivos README.md de cada proyecto o consulta los logs de error.
