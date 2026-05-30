# Dashboard App — Next.js + shadcn/ui

Aplicación de gestión de proyectos y equipo construida con Next.js, shadcn/ui y Tailwind CSS v4. Desarrollada como práctica de laboratorio S11 — TECSUP 2026-1.

## Stack

| Tecnología | Versión |
|---|---|
| Next.js | 16.2.6 |
| React | 19.2.4 |
| TypeScript | 5.x |
| Tailwind CSS | 4.x |
| shadcn/ui | 4.8.3 |
| date-fns | 4.x |

## Requisitos previos

- Node.js 18.17 o superior
- npm 9+

## Instalación y ejecución

```bash
# Instalar dependencias
npm install

# Modo desarrollo (Turbopack)
npm run dev

# Build de producción
npm run build
npm start
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

## Funcionalidades

### Resumen
Métricas dinámicas calculadas en tiempo real desde los datos en memoria: total de proyectos, tareas completadas, miembros activos y tareas en progreso. Muestra actividad reciente con nombre del miembro asignado.

### Proyectos
CRUD completo de proyectos. Campos: título, descripción, categoría, prioridad, estado, progreso (%), miembros del equipo. Incluye diálogo de detalles con lista de miembros y barra de progreso.

### Equipo
CRUD completo de miembros. Campos: nombre, email, rol, posición (Junior/Mid/Senior/Lead), teléfono, fecha de nacimiento, proyecto asignado, estado activo/inactivo.

### Tareas
CRUD completo con paginación (5 por página). Campos: descripción, proyecto, estado, prioridad, asignado a, fecha límite (Calendar picker). Navegación con botones Anterior/Siguiente y páginas numeradas.

### Configuración
Formulario de configuración con simulación de guardado. Secciones: notificaciones, preferencias regionales (idioma, zona horaria) y seguridad (2FA, perfil público).

## Componentes shadcn/ui utilizados

| Componente | Uso |
|---|---|
| Spinner | Indicador de carga en operaciones async |
| Alert | Mensajes de confirmación/error |
| Calendar | Date picker en formulario de tareas |
| Pagination | Navegación en tabla de tareas |
| Dialog | Formularios de creación y edición |
| Select | Campos de selección en formularios |
| Switch | Toggles en configuración y equipo |
| Badge | Estado y prioridad en tablas |
| Card | Proyectos y secciones de configuración |
| Table | Listado de tareas |
| Avatar | Foto de miembro en listado de equipo |
| Popover | Contenedor del Calendar |

## Arquitectura

El estado global vive en `src/app/dashboard/page.tsx` mediante `useState`. Los datos se pasan como props a cada sección. Las eliminaciones en cascada se manejan en los handlers del dashboard (borrar un proyecto limpia las referencias en tareas y miembros).

```
src/
├── app/
│   ├── dashboard/page.tsx   # Estado global + handlers + tabs
│   └── globals.css          # Tema azul (oklch)
├── components/
│   ├── ProjectsSection.tsx
│   ├── TeamSection.tsx
│   ├── TasksSection.tsx
│   ├── SettingsSection.tsx
│   └── ui/                  # Componentes shadcn/ui
└── lib/
    ├── types.ts             # Interfaces TypeScript
    └── initial-data.ts      # Datos de ejemplo
```

## Autor

Juan Aguirre — juan.aguirre.s@tecsup.edu.pe  
TECSUP · Desarrollo de Aplicaciones Web Avanzado · Semana 11 · 2026-1
