# Sistema de Gestión de Citas

Sistema completo de gestión de citas desarrollado con React (Vite), Tailwind CSS y Supabase como backend.

## 🎨 Características

- **Autenticación**: Login y registro con Supabase Auth
- **Dashboard de Cliente**: 
  - Selector de servicios (Asesoría, Desarrollo, Diseño)
  - Calendario interactivo para seleccionar fecha y hora
  - Listado de citas programadas con opción de cancelación
- **Panel de Administración**:
  - Vista de todas las citas del sistema
  - Filtrado por fecha
  - Estadísticas generales
- **Diseño Mobile-First** con tema oscuro premium
- **Estados de carga** con spinners durante operaciones asíncronas

## 🚀 Configuración

### Prerrequisitos

- Node.js (v18 o superior)
- npm o yarn
- Cuenta de Supabase

### Instalación

1. Clona el repositorio y navega al directorio del proyecto:
```bash
cd proyecto1-Sistema de Gestión de Citas
```

2. Instala las dependencias:
```bash
npm install
```

### Configuración de Supabase

1. Crea un nuevo proyecto en [Supabase](https://supabase.com)
2. Ve a Settings → API y copia tu Project URL y Anon Key
3. Crea un archivo `.env` en la raíz del proyecto basándote en `.env.example`:
```bash
cp .env.example .env
```

4. Edita `.env` y agrega tus credenciales de Supabase:
```env
VITE_SUPABASE_URL=tu_supabase_project_url
VITE_SUPABASE_ANON_KEY=tu_supabase_anon_key
```

### Configuración de la Base de Datos

Ejecuta el siguiente SQL en el SQL Editor de Supabase para crear la tabla necesaria:

```sql
-- Crear tabla de appointments
CREATE TABLE appointments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  user_email TEXT NOT NULL,
  service_name TEXT NOT NULL,
  appointment_date TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear índice para mejor rendimiento
CREATE INDEX idx_appointments_user_id ON appointments(user_id);
CREATE INDEX idx_appointments_date ON appointments(appointment_date);

-- Habilitar RLS (Row Level Security)
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- Política para que los usuarios solo vean sus propias citas
CREATE POLICY "Users can view own appointments"
  ON appointments FOR SELECT
  USING (auth.uid() = user_id);

-- Política para que los usuarios creen sus propias citas
CREATE POLICY "Users can create own appointments"
  ON appointments FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Política para que los usuarios eliminen sus propias citas
CREATE POLICY "Users can delete own appointments"
  ON appointments FOR DELETE
  USING (auth.uid() = user_id);

-- Opcional: Política para administradores (ver todas las citas)
-- Nota: Debes configurar roles personalizados en Supabase para esto
```

### Ejecutar el Proyecto

1. Inicia el servidor de desarrollo:
```bash
npm run dev
```

2. Abre tu navegador en `http://localhost:5173`

## 📁 Estructura del Proyecto

```
proyecto1-Sistema de Gestión de Citas/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── AppointmentCard.jsx
│   │   ├── Calendar.jsx
│   │   ├── Navbar.jsx
│   │   ├── ServiceSelector.jsx
│   │   └── Spinner.jsx
│   ├── views/               # Vistas principales
│   │   ├── AdminPanel.jsx
│   │   ├── Auth.jsx
│   │   └── ClientDashboard.jsx
│   ├── App.jsx              # Componente principal con routing
│   ├── index.css            # Estilos globales
│   ├── main.jsx             # Punto de entrada
│   └── supabaseClient.js    # Cliente de Supabase
├── .env.example             # Ejemplo de variables de entorno
├── index.html               # HTML principal
├── package.json             # Dependencias
├── postcss.config.js        # Configuración de PostCSS
├── tailwind.config.js       # Configuración de Tailwind CSS
└── vite.config.js           # Configuración de Vite
```

## 🎨 Tema de Colores

- **Fondo**: `#0B0F17`
- **Texto**: `#E2E8F0`
- **Tarjetas**: `#151D2A`
- **Primario**: `#3B82F6` (azul)
- **Primario Hover**: `#2563EB`

## 📱 Rutas

- `/` - Autenticación (Login/Registro)
- `/dashboard` - Dashboard del cliente
- `/admin` - Panel de administración

## 🔧 Tecnologías Utilizadas

- **React 18** - Framework frontend
- **Vite** - Build tool y servidor de desarrollo
- **React Router DOM** - Enrutamiento
- **Tailwind CSS** - Framework de estilos
- **Supabase** - Backend-as-a-Service (Auth + PostgreSQL)
- **Lucide React** - Iconos

## 📝 Notas

- El sistema utiliza Row Level Security (RLS) de Supabase para proteger los datos
- Las fechas se almacenan en UTC en la base de datos
- El calendario solo permite seleccionar fechas futuras
- Los horarios disponibles son de 09:00 a 17:00 con descanso a las 13:00

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor, abre un issue o pull request para cualquier mejora.

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la Licencia MIT.
