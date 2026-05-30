"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ProjectsSection } from "@/components/ProjectsSection"
import { TeamSection } from "@/components/TeamSection"
import { TasksSection } from "@/components/TasksSection"
import { SettingsSection } from "@/components/SettingsSection"
import { initialProjects, initialTeamMembers, initialTasks, initialSettings } from "@/lib/initial-data"
import type { Project, TeamMember, Task, AppSettings } from "@/lib/types"

export default function DashboardPage() {
  const [projects, setProjects] = useState<Project[]>(initialProjects)
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(initialTeamMembers)
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [settings, setSettings] = useState<AppSettings>(initialSettings)

  // ── Project handlers ──────────────────────────────────────────
  const addProject = (p: Omit<Project, "id">) => {
    const id = Math.max(0, ...projects.map(x => x.id)) + 1
    setProjects(prev => [...prev, { ...p, id }])
  }
  const updateProject = (p: Project) => setProjects(prev => prev.map(x => x.id === p.id ? p : x))
  const deleteProject = (id: number) => {
    setProjects(prev => prev.filter(x => x.id !== id))
    setTasks(prev => prev.map(t => t.projectId === id ? { ...t, projectId: null } : t))
    setTeamMembers(prev => prev.map(m => m.projectId === id ? { ...m, projectId: null } : m))
  }

  // ── Team handlers ─────────────────────────────────────────────
  const addMember = (m: Omit<TeamMember, "userId">) => {
    const userId = Math.max(0, ...teamMembers.map(x => x.userId)) + 1
    setTeamMembers(prev => [...prev, { ...m, userId }])
  }
  const updateMember = (m: TeamMember) => setTeamMembers(prev => prev.map(x => x.userId === m.userId ? m : x))
  const deleteMember = (userId: number) => {
    setTeamMembers(prev => prev.filter(x => x.userId !== userId))
    setTasks(prev => prev.map(t => t.userId === userId ? { ...t, userId: null } : t))
  }

  // ── Task handlers ─────────────────────────────────────────────
  const addTask = (t: Omit<Task, "id">) => {
    const id = Math.max(0, ...tasks.map(x => x.id)) + 1
    setTasks(prev => [...prev, { ...t, id }])
  }
  const updateTask = (t: Task) => setTasks(prev => prev.map(x => x.id === t.id ? t : x))
  const deleteTask = (id: number) => setTasks(prev => prev.filter(x => x.id !== id))

  // ── Dynamic metrics ───────────────────────────────────────────
  const totalProjects = projects.length
  const completedTasks = tasks.filter(t => t.status === "Completado").length
  const activeMembers = teamMembers.filter(m => m.isActive).length
  const inProgressTasks = tasks.filter(t => t.status === "En progreso").length

  const recentActivity = [
    ...tasks.filter(t => t.status === "En progreso").slice(0, 2).map(t => ({
      user: teamMembers.find(m => m.userId === t.userId)?.name ?? "Sin asignar",
      action: "está trabajando en",
      task: t.description,
      time: "Reciente",
    })),
    ...tasks.filter(t => t.status === "Completado").slice(0, 2).map(t => ({
      user: teamMembers.find(m => m.userId === t.userId)?.name ?? "Sin asignar",
      action: "completó",
      task: t.description,
      time: "Reciente",
    })),
  ].slice(0, 4)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Dashboard de Proyectos</h1>
          <p className="text-slate-600">Gestiona tus proyectos y tareas con shadcn/ui</p>
        </div>

        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Resumen</TabsTrigger>
            <TabsTrigger value="projects">Proyectos</TabsTrigger>
            <TabsTrigger value="team">Equipo</TabsTrigger>
            <TabsTrigger value="settings">Configuración</TabsTrigger>
            <TabsTrigger value="tasks">Tareas</TabsTrigger>
          </TabsList>

          {/* ── Tab: Overview ────────────────────────────────── */}
          <TabsContent value="overview" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Proyectos</CardTitle>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="h-4 w-4 text-muted-foreground">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{totalProjects}</div>
                  <p className="text-xs text-muted-foreground">{projects.filter(p => p.status === "Completado").length} completados</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Tareas Completadas</CardTitle>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="h-4 w-4 text-muted-foreground">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{completedTasks}</div>
                  <p className="text-xs text-muted-foreground">{inProgressTasks} en progreso</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Tareas</CardTitle>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="h-4 w-4 text-muted-foreground">
                    <rect width="20" height="14" x="2" y="5" rx="2" /><path d="M2 10h20" />
                  </svg>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{tasks.length}</div>
                  <p className="text-xs text-muted-foreground">{tasks.filter(t => t.status === "Pendiente").length} pendientes</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Miembros Activos</CardTitle>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="h-4 w-4 text-muted-foreground">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{activeMembers}</div>
                  <p className="text-xs text-muted-foreground">{teamMembers.length} en total</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Actividad Reciente</CardTitle>
                <CardDescription>Basada en el estado actual de las tareas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.length > 0 ? recentActivity.map((activity, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <Avatar>
                        <AvatarFallback className="bg-primary/10 text-primary">{activity.user[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="text-sm font-medium leading-none">{activity.user}</p>
                        <p className="text-sm text-muted-foreground">{activity.action} <span className="font-medium">{activity.task}</span></p>
                      </div>
                      <div className="text-sm text-muted-foreground">{activity.time}</div>
                    </div>
                  )) : (
                    <p className="text-sm text-muted-foreground text-center py-4">No hay actividad reciente.</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Projects summary */}
            <Card>
              <CardHeader>
                <CardTitle>Estado de Proyectos</CardTitle>
                <CardDescription>Resumen del progreso general</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {projects.slice(0, 4).map(p => (
                    <div key={p.id} className="flex items-center gap-4">
                      <div className="w-32 truncate text-sm font-medium">{p.title}</div>
                      <div className="flex-1">
                        <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
                          <div className="h-full bg-primary transition-all" style={{ width: `${p.progress}%` }} />
                        </div>
                      </div>
                      <span className="text-sm text-muted-foreground w-10 text-right">{p.progress}%</span>
                      <Badge variant={p.status === "Completado" ? "default" : p.status === "En revisión" ? "secondary" : "outline"} className="w-24 justify-center text-xs">
                        {p.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ── Tab: Projects ────────────────────────────────── */}
          <TabsContent value="projects">
            <ProjectsSection
              projects={projects}
              teamMembers={teamMembers}
              onAdd={addProject}
              onDelete={deleteProject}
              onUpdate={updateProject}
            />
          </TabsContent>

          {/* ── Tab: Team ────────────────────────────────────── */}
          <TabsContent value="team">
            <Card>
              <CardHeader>
                <CardTitle>Miembros del Equipo</CardTitle>
                <CardDescription>Gestiona los miembros de tu equipo y sus roles</CardDescription>
              </CardHeader>
              <CardContent>
                <TeamSection
                  members={teamMembers}
                  projects={projects}
                  onAdd={addMember}
                  onUpdate={updateMember}
                  onDelete={deleteMember}
                />
              </CardContent>
            </Card>
          </TabsContent>

          {/* ── Tab: Settings ────────────────────────────────── */}
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>Configuración</CardTitle>
                <CardDescription>Administra las preferencias de tu cuenta</CardDescription>
              </CardHeader>
              <CardContent>
                <SettingsSection settings={settings} onSave={setSettings} />
              </CardContent>
            </Card>
          </TabsContent>

          {/* ── Tab: Tasks ───────────────────────────────────── */}
          <TabsContent value="tasks">
            <Card>
              <CardHeader>
                <CardTitle>Gestión de Tareas</CardTitle>
                <CardDescription>Administra todas las tareas de tus proyectos</CardDescription>
              </CardHeader>
              <CardContent>
                <TasksSection
                  tasks={tasks}
                  projects={projects}
                  members={teamMembers}
                  onAdd={addTask}
                  onUpdate={updateTask}
                  onDelete={deleteTask}
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
