"use client"

import { useState } from "react"
import { Trash2, Eye, Plus, Users } from "lucide-react"
import { Spinner } from "@/components/ui/spinner"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import type { Project, TeamMember } from "@/lib/types"

interface ProjectsSectionProps {
  projects: Project[]
  teamMembers: TeamMember[]
  onAdd: (p: Omit<Project, "id">) => void
  onDelete: (id: number) => void
  onUpdate: (p: Project) => void
}

const statusVariant = (status: string) => {
  if (status === "Completado") return "default"
  if (status === "En revisión") return "secondary"
  return "outline"
}

const EMPTY_FORM = { title: "", description: "", category: "", priority: "", status: "En progreso" as Project["status"], progress: 0, memberIds: [] as number[] }

export function ProjectsSection({ projects, teamMembers, onAdd, onDelete, onUpdate }: ProjectsSectionProps) {
  const [createOpen, setCreateOpen] = useState(false)
  const [detailsProject, setDetailsProject] = useState<Project | null>(null)
  const [editProject, setEditProject] = useState<Project | null>(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [loading, setLoading] = useState(false)
  const [alert, setAlert] = useState("")

  const showAlert = (msg: string) => {
    setAlert(msg)
    setTimeout(() => setAlert(""), 3000)
  }

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title || !form.category || !form.priority) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    onAdd({ ...form })
    setLoading(false)
    setForm(EMPTY_FORM)
    setCreateOpen(false)
    showAlert(`Proyecto "${form.title}" creado exitosamente.`)
  }

  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editProject) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    onUpdate(editProject)
    setLoading(false)
    setEditProject(null)
    showAlert("Proyecto actualizado correctamente.")
  }

  const handleDelete = (p: Project) => {
    onDelete(p.id)
    showAlert(`Proyecto "${p.title}" eliminado.`)
  }

  return (
    <div className="space-y-4">
      {alert && (
        <Alert className="border-primary/30 bg-primary/5">
          <AlertDescription className="text-primary font-medium">{alert}</AlertDescription>
        </Alert>
      )}

      <div className="flex justify-end">
        <Dialog open={createOpen} onOpenChange={setCreateOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="mr-2 h-4 w-4" />Nuevo Proyecto</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[525px]">
            <form onSubmit={handleCreate}>
              <DialogHeader>
                <DialogTitle>Crear Nuevo Proyecto</DialogTitle>
                <DialogDescription>Completa la información. Haz click en guardar cuando termines.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label>Nombre del Proyecto <span className="text-red-500">*</span></Label>
                  <Input placeholder="Mi Proyecto" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
                </div>
                <div className="grid gap-2">
                  <Label>Descripción</Label>
                  <Input placeholder="Breve descripción..." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label>Categoría <span className="text-red-500">*</span></Label>
                    <Select value={form.category} onValueChange={v => setForm({ ...form, category: v })}>
                      <SelectTrigger><SelectValue placeholder="Selecciona" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="web">Desarrollo Web</SelectItem>
                        <SelectItem value="mobile">Mobile</SelectItem>
                        <SelectItem value="design">Diseño</SelectItem>
                        <SelectItem value="marketing">Marketing</SelectItem>
                        <SelectItem value="other">Otro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label>Prioridad <span className="text-red-500">*</span></Label>
                    <Select value={form.priority} onValueChange={v => setForm({ ...form, priority: v })}>
                      <SelectTrigger><SelectValue placeholder="Selecciona" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Baja</SelectItem>
                        <SelectItem value="medium">Media</SelectItem>
                        <SelectItem value="high">Alta</SelectItem>
                        <SelectItem value="urgent">Urgente</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label>Miembros del equipo</Label>
                  <Select onValueChange={v => {
                    const id = Number(v)
                    setForm(f => ({ ...f, memberIds: f.memberIds.includes(id) ? f.memberIds.filter(x => x !== id) : [...f.memberIds, id] }))
                  }}>
                    <SelectTrigger><SelectValue placeholder="Agregar miembro..." /></SelectTrigger>
                    <SelectContent>
                      {teamMembers.map(m => (
                        <SelectItem key={m.userId} value={String(m.userId)}>
                          {form.memberIds.includes(m.userId) ? "✓ " : ""}{m.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {form.memberIds.length > 0 && (
                    <p className="text-xs text-muted-foreground">
                      {form.memberIds.length} miembro(s): {teamMembers.filter(m => form.memberIds.includes(m.userId)).map(m => m.name.split(" ")[0]).join(", ")}
                    </p>
                  )}
                </div>
                <div className="grid gap-2">
                  <Label>Progreso inicial (%)</Label>
                  <Input type="number" min={0} max={100} placeholder="0" value={form.progress || ""} onChange={e => setForm({ ...form, progress: Number(e.target.value) })} />
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setCreateOpen(false)}>Cancelar</Button>
                <Button type="submit" disabled={loading}>
                  {loading ? <><Spinner className="mr-2" />Creando...</> : "Crear Proyecto"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map(project => (
          <Card key={project.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </div>
                <Badge variant={statusVariant(project.status)}>{project.status}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Progreso</span>
                    <span className="font-medium">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
                    <div className="h-full bg-primary transition-all" style={{ width: `${project.progress}%` }} />
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {project.memberIds.length} miembros
                  </div>
                </div>
                <div className="flex gap-2 pt-1">
                  <Button size="sm" variant="ghost" className="flex-1" onClick={() => setDetailsProject(project)}>
                    <Eye className="mr-1 h-3 w-3" />Ver detalles
                  </Button>
                  <Button size="sm" variant="ghost" className="flex-1" onClick={() => setEditProject(project)}>
                    Editar
                  </Button>
                  <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => handleDelete(project)}>
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Details Dialog */}
      <Dialog open={!!detailsProject} onOpenChange={() => setDetailsProject(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{detailsProject?.title}</DialogTitle>
            <DialogDescription>{detailsProject?.description}</DialogDescription>
          </DialogHeader>
          {detailsProject && (
            <div className="space-y-3 py-2">
              <div className="flex gap-2">
                <Badge variant={statusVariant(detailsProject.status)}>{detailsProject.status}</Badge>
                <Badge variant="outline">{detailsProject.priority}</Badge>
                <Badge variant="outline">{detailsProject.category}</Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Progreso: {detailsProject.progress}%</p>
                <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: `${detailsProject.progress}%` }} />
                </div>
              </div>
              <div>
                <p className="text-sm font-medium mb-1">Miembros del equipo ({detailsProject.memberIds.length})</p>
                <div className="flex flex-wrap gap-1">
                  {teamMembers.filter(m => detailsProject.memberIds.includes(m.userId)).map(m => (
                    <Badge key={m.userId} variant="secondary">{m.name}</Badge>
                  ))}
                  {detailsProject.memberIds.length === 0 && <span className="text-sm text-muted-foreground">Sin miembros asignados</span>}
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setDetailsProject(null)}>Cerrar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={!!editProject} onOpenChange={() => setEditProject(null)}>
        <DialogContent className="sm:max-w-[525px]">
          {editProject && (
            <form onSubmit={handleEdit}>
              <DialogHeader>
                <DialogTitle>Editar Proyecto</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label>Nombre</Label>
                  <Input value={editProject.title} onChange={e => setEditProject({ ...editProject, title: e.target.value })} />
                </div>
                <div className="grid gap-2">
                  <Label>Descripción</Label>
                  <Input value={editProject.description} onChange={e => setEditProject({ ...editProject, description: e.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label>Estado</Label>
                    <Select value={editProject.status} onValueChange={v => setEditProject({ ...editProject, status: v as Project["status"] })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Planificado">Planificado</SelectItem>
                        <SelectItem value="En progreso">En progreso</SelectItem>
                        <SelectItem value="En revisión">En revisión</SelectItem>
                        <SelectItem value="Completado">Completado</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label>Progreso (%)</Label>
                    <Input type="number" min={0} max={100} value={editProject.progress} onChange={e => setEditProject({ ...editProject, progress: Number(e.target.value) })} />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setEditProject(null)}>Cancelar</Button>
                <Button type="submit" disabled={loading}>
                  {loading ? <><Spinner className="mr-2" />Guardando...</> : "Guardar Cambios"}
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
