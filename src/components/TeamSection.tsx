"use client"

import { useState } from "react"
import { Plus, Trash2, Pencil } from "lucide-react"
import { Spinner } from "@/components/ui/spinner"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Alert, AlertDescription } from "@/components/ui/alert"
import type { TeamMember, Project } from "@/lib/types"

interface TeamSectionProps {
  members: TeamMember[]
  projects: Project[]
  onAdd: (m: Omit<TeamMember, "userId">) => void
  onUpdate: (m: TeamMember) => void
  onDelete: (userId: number) => void
}

const EMPTY_FORM: Omit<TeamMember, "userId"> = {
  name: "", email: "", role: "", position: "", birthdate: "", phone: "", projectId: null, isActive: true,
}

const ROLES = ["Frontend Developer", "Backend Developer", "Full Stack Developer", "UI/UX Designer", "DevOps Engineer", "Project Manager", "QA Engineer"]

export function TeamSection({ members, projects, onAdd, onUpdate, onDelete }: TeamSectionProps) {
  const [createOpen, setCreateOpen] = useState(false)
  const [editMember, setEditMember] = useState<TeamMember | null>(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [loading, setLoading] = useState(false)
  const [alert, setAlert] = useState("")

  const showAlert = (msg: string) => {
    setAlert(msg)
    setTimeout(() => setAlert(""), 3000)
  }

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.role) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    onAdd(form)
    setLoading(false)
    setForm(EMPTY_FORM)
    setCreateOpen(false)
    showAlert(`Miembro "${form.name}" agregado exitosamente.`)
  }

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editMember) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 600))
    onUpdate(editMember)
    setLoading(false)
    setEditMember(null)
    showAlert("Miembro actualizado correctamente.")
  }

  const handleDelete = (m: TeamMember) => {
    onDelete(m.userId)
    showAlert(`Miembro "${m.name}" eliminado.`)
  }

  const MemberForm = ({ data, onChange, onSubmit }: {
    data: Omit<TeamMember, "userId"> | TeamMember
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onChange: (updated: any) => void
    onSubmit: (e: React.FormEvent) => void
  }) => (
    <form onSubmit={onSubmit}>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label>Nombre <span className="text-red-500">*</span></Label>
            <Input value={data.name} onChange={e => onChange({ ...data, name: e.target.value })} />
          </div>
          <div className="grid gap-2">
            <Label>Email <span className="text-red-500">*</span></Label>
            <Input type="email" value={data.email} onChange={e => onChange({ ...data, email: e.target.value })} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label>Rol <span className="text-red-500">*</span></Label>
            <Select value={data.role} onValueChange={v => onChange({ ...data, role: v })}>
              <SelectTrigger><SelectValue placeholder="Selecciona rol" /></SelectTrigger>
              <SelectContent>
                {ROLES.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label>Posición</Label>
            <Select value={data.position} onValueChange={v => onChange({ ...data, position: v })}>
              <SelectTrigger><SelectValue placeholder="Selecciona" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Junior">Junior</SelectItem>
                <SelectItem value="Mid">Mid</SelectItem>
                <SelectItem value="Senior">Senior</SelectItem>
                <SelectItem value="Lead">Lead</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label>Teléfono</Label>
            <Input value={data.phone} onChange={e => onChange({ ...data, phone: e.target.value })} placeholder="+51 999 000 000" />
          </div>
          <div className="grid gap-2">
            <Label>Fecha de nacimiento</Label>
            <Input type="date" value={data.birthdate} onChange={e => onChange({ ...data, birthdate: e.target.value })} />
          </div>
        </div>
        <div className="grid gap-2">
          <Label>Proyecto asignado</Label>
          <Select value={data.projectId ? String(data.projectId) : "none"} onValueChange={v => onChange({ ...data, projectId: v === "none" ? null : Number(v) })}>
            <SelectTrigger><SelectValue placeholder="Sin asignar" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="none">Sin asignar</SelectItem>
              {projects.map(p => <SelectItem key={p.id} value={String(p.id)}>{p.title}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-3">
          <Switch checked={data.isActive} onCheckedChange={v => onChange({ ...data, isActive: v })} />
          <Label>Miembro activo</Label>
        </div>
      </div>
      <DialogFooter>
        <Button type="button" variant="outline" onClick={() => { setCreateOpen(false); setEditMember(null) }}>Cancelar</Button>
        <Button type="submit" disabled={loading}>
          {loading ? <><Spinner className="mr-2" />Guardando...</> : "Guardar"}
        </Button>
      </DialogFooter>
    </form>
  )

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
            <Button><Plus className="mr-2 h-4 w-4" />Agregar Miembro</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[540px]">
            <DialogHeader>
              <DialogTitle>Nuevo Miembro del Equipo</DialogTitle>
              <DialogDescription>Completa todos los campos requeridos.</DialogDescription>
            </DialogHeader>
            <MemberForm data={form} onChange={setForm as (d: typeof form) => void} onSubmit={handleCreate} />
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-3">
        {members.map(member => (
          <div key={member.userId} className="flex items-center justify-between p-4 border rounded-lg bg-card">
            <div className="flex items-center gap-4">
              <Avatar>
                <AvatarFallback className="bg-primary/10 text-primary">
                  {member.name.split(" ").map(n => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-medium">{member.name}</p>
                <p className="text-sm text-muted-foreground">{member.role} · {member.position}</p>
                <p className="text-xs text-muted-foreground">{member.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {projects.find(p => p.id === member.projectId) && (
                <Badge variant="outline" className="hidden md:flex text-xs">
                  {projects.find(p => p.id === member.projectId)?.title}
                </Badge>
              )}
              <Badge variant={member.isActive ? "default" : "secondary"}>
                {member.isActive ? "Activo" : "Inactivo"}
              </Badge>
              <Button size="sm" variant="ghost" onClick={() => setEditMember(member)}>
                <Pencil className="h-3 w-3" />
              </Button>
              <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => handleDelete(member)}>
                <Trash2 className="h-3 w-3" />
              </Button>
            </div>
          </div>
        ))}
        {members.length === 0 && (
          <p className="text-center text-muted-foreground py-8">No hay miembros. Agrega uno arriba.</p>
        )}
      </div>

      {/* Edit Dialog */}
      <Dialog open={!!editMember} onOpenChange={() => setEditMember(null)}>
        <DialogContent className="sm:max-w-[540px]">
          <DialogHeader>
            <DialogTitle>Editar Miembro</DialogTitle>
          </DialogHeader>
          {editMember && (
            <MemberForm data={editMember} onChange={setEditMember as (d: typeof editMember) => void} onSubmit={handleUpdate} />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
