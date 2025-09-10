# PractiCRUD Frontend

Frontend moderno para la API de PractiCRUD desarrollado con React, TypeScript, Vite y Tailwind CSS.

## 🚀 Características

- **Autenticación JWT**: Sistema de login seguro con gestión de tokens
- **CRUD Completo**: Crear, leer, actualizar y eliminar usuarios
- **UI Moderna**: Interfaz limpia y responsive con Tailwind CSS
- **Validación**: Formularios con validación en tiempo real usando Zod
- **TypeScript**: Tipado fuerte para mayor seguridad y productividad
- **Estado Global**: Gestión de autenticación con Context API
- **Rutas Protegidas**: Navegación segura basada en autenticación

## 🛠️ Tecnologías

- **React 18** - Biblioteca de interfaz de usuario
- **TypeScript** - Tipado estático
- **Vite** - Build tool y servidor de desarrollo
- **React Router DOM** - Enrutamiento
- **Axios** - Cliente HTTP
- **React Hook Form** - Manejo de formularios
- **Zod** - Validación de esquemas
- **Tailwind CSS** - Framework de CSS
- **Headless UI** - Componentes accesibles
- **Heroicons** - Iconografía

## 📦 Instalación

1. **Clonar el repositorio** (si aplica) o navegar al directorio del proyecto:
   ```bash
   cd practicrud-frontend
   ```

2. **Instalar dependencias**:
   ```bash
   npm install
   ```

3. **Configurar variables de entorno** (opcional):
   - El frontend está configurado para conectarse a `http://localhost:3000/api/v1`
   - Si tu backend está en otra URL, modifica `src/config/api.config.ts`

4. **Iniciar el servidor de desarrollo**:
   ```bash
   npm run dev
   ```

5. **Abrir en el navegador**:
   - La aplicación estará disponible en `http://localhost:5173`

## 🏃‍♂️ Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Vista previa de la build de producción
- `npm run lint` - Ejecuta el linter

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── ui/             # Componentes de UI base
│   ├── forms/          # Formularios específicos
│   ├── ProtectedRoute.tsx
│   ├── UserTable.tsx
│   └── UserDetails.tsx
├── context/            # Context providers
│   └── AuthContext.tsx
├── hooks/              # Custom hooks
│   └── useUsers.ts
├── pages/              # Páginas de la aplicación
│   ├── Login.tsx
│   └── Dashboard.tsx
├── services/           # Servicios de API
│   ├── http.service.ts
│   ├── auth.service.ts
│   └── user.service.ts
├── types/              # Definiciones de TypeScript
│   ├── auth.types.ts
│   ├── user.types.ts
│   └── api.types.ts
├── config/             # Configuración
│   └── api.config.ts
├── utils/              # Utilidades
│   └── cn.ts
└── App.tsx             # Componente principal
```

## 🔐 Autenticación

El sistema de autenticación funciona de la siguiente manera:

1. **Login**: El usuario ingresa email y contraseña
2. **Token JWT**: El backend devuelve un token de acceso
3. **Almacenamiento**: El token se guarda en localStorage
4. **Interceptors**: Axios agrega automáticamente el token a las peticiones
5. **Rutas Protegidas**: Se verifica la autenticación antes de mostrar contenido

## 👥 Gestión de Usuarios

### Funcionalidades disponibles:

- **Listar Usuarios**: Vista en tabla con información básica
- **Ver Detalles**: Modal con información completa del usuario
- **Crear Usuario**: Formulario con validación completa
- **Editar Usuario**: Modificar datos existentes
- **Eliminar Usuario**: Confirmación antes de eliminar
- **Estados**: Usuarios activos/inactivos

### Validaciones:

- **Nombre/Apellido**: 2-100 caracteres
- **Email**: Formato válido y único
- **Contraseña**: Mínimo 8 caracteres con mayúscula, minúscula, número y carácter especial

## 🎨 UI/UX

- **Responsive**: Funciona en desktop, tablet y móvil
- **Accesible**: Componentes con soporte para lectores de pantalla
- **Loading States**: Indicadores visuales durante operaciones
- **Error Handling**: Mensajes claros de error
- **Confirmaciones**: Modales para acciones destructivas

## 🔧 Configuración

### API Backend

La configuración de la API se encuentra en `src/config/api.config.ts`:

```typescript
export const API_CONFIG = {
  BASE_URL: 'http://localhost:3000/api/v1',
  TIMEOUT: 10000,
  HEADERS: {
    'Content-Type': 'application/json',
  },
} as const;
```

### Personalización

- **Colores**: Modifica `tailwind.config.js` para cambiar la paleta
- **Componentes**: Los componentes UI están en `src/components/ui/`
- **Validaciones**: Esquemas Zod en los formularios

## 🚀 Deployment

1. **Build de producción**:
   ```bash
   npm run build
   ```

2. **Los archivos se generan en** `dist/`

3. **Servir archivos estáticos** con cualquier servidor web (Nginx, Apache, Vercel, Netlify, etc.)

## 🤝 Integración con Backend

Este frontend está diseñado para trabajar con la API de PractiCRUD que debe estar ejecutándose en `http://localhost:3000`.

### Endpoints utilizados:

- `POST /api/v1/auth/login` - Autenticación
- `GET /api/v1/usuarios` - Listar usuarios
- `POST /api/v1/usuarios` - Crear usuario
- `GET /api/v1/usuarios/:id` - Obtener usuario
- `PATCH /api/v1/usuarios/:id` - Actualizar usuario
- `DELETE /api/v1/usuarios/:id` - Eliminar usuario

## 📝 Notas de Desarrollo

- Las interfaces TypeScript coinciden exactamente con los DTOs del backend
- Los interceptors de Axios manejan automáticamente la autenticación
- El Context API proporciona estado global para la autenticación
- Los formularios usan React Hook Form para mejor rendimiento
- Tailwind CSS proporciona utilidades para styling consistente

## 🆘 Troubleshooting

### Problemas comunes:

1. **Error de CORS**: Asegúrate de que el backend tenga CORS configurado para `http://localhost:5173`
2. **Token expirado**: El frontend redirige automáticamente al login
3. **Error de conexión**: Verifica que el backend esté ejecutándose en el puerto 3000

### Logs útiles:

- Los errores de API se muestran en la consola del navegador
- Los errores de autenticación se muestran en la UI

---

¡Listo para desarrollar! 🎉