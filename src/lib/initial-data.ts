import type { Project, TeamMember, Task, AppSettings } from "./types"

export const initialProjects: Project[] = [
  { id: 1, title: "E-commerce Platform", description: "Plataforma de comercio electrónico con Next.js", category: "web", priority: "high", status: "En progreso", progress: 65, memberIds: [1, 2, 4, 5] },
  { id: 2, title: "Mobile App", description: "Aplicación móvil con React Native", category: "mobile", priority: "high", status: "En revisión", progress: 90, memberIds: [1, 3, 5] },
  { id: 3, title: "Dashboard Analytics", description: "Panel de análisis con visualizaciones", category: "web", priority: "medium", status: "Planificado", progress: 20, memberIds: [2, 4, 5] },
  { id: 4, title: "API Gateway", description: "Microservicios con Node.js", category: "web", priority: "urgent", status: "En progreso", progress: 45, memberIds: [1, 2, 3, 4, 5] },
  { id: 5, title: "Design System", description: "Librería de componentes reutilizables", category: "design", priority: "low", status: "Completado", progress: 100, memberIds: [3, 4] },
  { id: 6, title: "Marketing Website", description: "Sitio web institucional", category: "marketing", priority: "medium", status: "En progreso", progress: 75, memberIds: [1, 3, 5] },
]

export const initialTeamMembers: TeamMember[] = [
  { userId: 1, name: "María García", email: "maria@example.com", role: "Frontend Developer", position: "Senior", birthdate: "1990-03-15", phone: "+51 999 111 222", projectId: 1, isActive: true },
  { userId: 2, name: "Juan Pérez", email: "juan@example.com", role: "Backend Developer", position: "Senior", birthdate: "1988-07-22", phone: "+51 999 333 444", projectId: 1, isActive: true },
  { userId: 3, name: "Ana López", email: "ana@example.com", role: "UI/UX Designer", position: "Mid", birthdate: "1995-11-08", phone: "+51 999 555 666", projectId: 2, isActive: false },
  { userId: 4, name: "Carlos Ruiz", email: "carlos@example.com", role: "DevOps Engineer", position: "Senior", birthdate: "1987-05-30", phone: "+51 999 777 888", projectId: 1, isActive: true },
  { userId: 5, name: "Laura Martínez", email: "laura@example.com", role: "Project Manager", position: "Lead", birthdate: "1992-09-14", phone: "+51 999 999 000", projectId: 1, isActive: true },
]

export const initialTasks: Task[] = [
  { id: 1, description: "Implementar autenticación", projectId: 1, status: "En progreso", priority: "Alta", userId: 1, dateline: "2025-11-15" },
  { id: 2, description: "Diseñar pantalla de perfil", projectId: 2, status: "Pendiente", priority: "Media", userId: 3, dateline: "2025-11-20" },
  { id: 3, description: "Configurar CI/CD", projectId: 4, status: "Completado", priority: "Alta", userId: 4, dateline: "2025-11-10" },
  { id: 4, description: "Optimizar queries SQL", projectId: 1, status: "En progreso", priority: "Urgente", userId: 2, dateline: "2025-11-12" },
  { id: 5, description: "Documentar API endpoints", projectId: 4, status: "Pendiente", priority: "Baja", userId: 5, dateline: "2025-11-25" },
]

export const initialSettings: AppSettings = {
  notifications: true,
  emailAlerts: true,
  language: "es",
  timezone: "America/Lima",
  twoFactor: false,
  profilePublic: true,
}
