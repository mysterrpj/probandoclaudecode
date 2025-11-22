# MEGAGYM - Sistema de Gestión de Gimnasio

Una aplicación web completa para gestionar un gimnasio moderno con sistema de membresías, pagos en línea y panel de administración.

## Características Principales

- **Landing Page Atractiva**: Página principal moderna con diseño responsivo
- **Sistema de Autenticación**: Registro e inicio de sesión con NextAuth.js
- **Gestión de Membresías**: Tres planes (Básico, Premium, VIP) con diferentes beneficios
- **Pagos en Línea**: Integración completa con Stripe para procesar pagos
- **Panel de Usuario**: Dashboard para que los clientes vean su membresía activa y historial de pagos
- **Panel de Administración**: Vista completa para administradores con estadísticas y gestión
- **Catálogo de Clases**: Visualización de clases grupales con horarios
- **Diseño Moderno**: Interfaz oscura con gradientes y animaciones usando Tailwind CSS

## Stack Tecnológico

- **Framework**: Next.js 14 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **Autenticación**: NextAuth.js
- **Pagos**: Stripe
- **Base de Datos**: Sistema en memoria (para desarrollo)
- **Encriptación**: bcryptjs

## Instalación y Configuración

### 1. Instalar Dependencias

```bash
npm install
```

### 2. Configurar Variables de Entorno

Copia el archivo `.env.example` a `.env` y configura las variables:

```bash
cp .env.example .env
```

Edita el archivo `.env`:

```env
# NextAuth
NEXTAUTH_SECRET="genera-un-secreto-aleatorio-aquí"
NEXTAUTH_URL="http://localhost:3000"

# Stripe (Obtén tus keys en https://dashboard.stripe.com/apikeys)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_tu_key_aquí"
STRIPE_SECRET_KEY="sk_test_tu_key_aquí"
STRIPE_WEBHOOK_SECRET="whsec_tu_webhook_secret_aquí"
```

### 3. Ejecutar en Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## Credenciales por Defecto

### Usuario Administrador
- **Email**: admin@megagym.com
- **Contraseña**: admin123

## Planes de Membresía

### Plan Básico - $29.99/mes
- Acceso al gimnasio
- Vestuarios y duchas
- Asesoría inicial

### Plan Premium - $49.99/mes
- Todo lo del Plan Básico
- Acceso a clases grupales
- Plan de entrenamiento personalizado
- Acceso 24/7

### Plan VIP - $79.99/mes
- Todo lo del Plan Premium
- Entrenador personal
- Acceso a zona VIP y spa
- Bebidas incluidas

## Rutas Principales

- `/` - Landing page
- `/login` - Inicio de sesión
- `/register` - Registro de nuevos usuarios
- `/planes` - Catálogo de membresías
- `/clases` - Horarios de clases
- `/dashboard` - Panel del usuario (requiere autenticación)
- `/admin` - Panel de administración (requiere rol admin)

## Comandos Útiles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Ejecutar en producción
npm start

# Linter
npm run lint
```

## Despliegue en Vercel

### Opción 1: Despliegue Automático (Recomendado)

1. Ve a [Vercel](https://vercel.com) y crea una cuenta (puedes usar GitHub)
2. Haz clic en "Add New Project"
3. Importa el repositorio `mysterrpj/probandoclaudecode`
4. Configura las variables de entorno:
   - `NEXTAUTH_SECRET` - Genera uno con: `openssl rand -base64 32`
   - `NEXTAUTH_URL` - Se configurará automáticamente por Vercel
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` - Tu key pública de Stripe
   - `STRIPE_SECRET_KEY` - Tu key secreta de Stripe
   - `STRIPE_WEBHOOK_SECRET` - Tu webhook secret de Stripe
5. Haz clic en "Deploy"

¡Tu aplicación estará disponible en un enlace como `https://tu-proyecto.vercel.app`!

### Opción 2: Despliegue con CLI

```bash
# Instalar Vercel CLI
npm i -g vercel

# Desplegar
vercel

# Para producción
vercel --prod
```

### Preview Links

Cada vez que hagas push a una rama, Vercel creará automáticamente un enlace de preview único para esa versión.

## Licencia

MIT License - Libre para uso personal y comercial.

---

Desarrollado con ❤️ para MEGAGYM
