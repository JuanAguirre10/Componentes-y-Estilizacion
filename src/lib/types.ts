export interface Project {
  id: number
  title: string
  description: string
  category: string
  priority: string
  status: "En progreso" | "En revisión" | "Planificado" | "Completado"
  progress: number
  memberIds: number[]
}

export interface TeamMember {
  userId: number
  name: string
  email: string
  role: string
  position: string
  birthdate: string
  phone: string
  projectId: number | null
  isActive: boolean
}

export interface Task {
  id: number
  description: string
  projectId: number | null
  status: "Pendiente" | "En progreso" | "Completado"
  priority: "Baja" | "Media" | "Alta" | "Urgente"
  userId: number | null
  dateline: string
}

export interface AppSettings {
  notifications: boolean
  emailAlerts: boolean
  language: string
  timezone: string
  twoFactor: boolean
  profilePublic: boolean
}
