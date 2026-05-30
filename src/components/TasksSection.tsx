"use client"

import { useState } from "react"
import { Plus, Trash2, Pencil, CalendarIcon } from "lucide-react"
import { Spinner } from "@/components/ui/spinner"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import type { Task, Project, TeamMember } from "@/lib/types"

interface TasksSectionProps {
  tasks: Task[]
  projects: Project[]
  members: TeamMember[]
  onAdd: (t: Omit<Task, "id">) => void
  onUpdate: (t: Task) => void
  onDelete: (id: number) => void
}

const ITEMS_PER_PAGE = 5

const statusVariant = (status: string) => {
  if (status === "Completado") return "default" as const
  if (status === "En progreso") return "secondary" as const
  return "outline" as const
}

const priorityVariant = (priority: string) => {
  if (priority === "Urgente") return "destructive" as const
  if (priority === "Alta") return "default" as const
  if (priority === "Media") return "secondary" as const
  return "outline" as const
}

const EMPTY_FORM: Omit<Task, "id"> = {
  description: "", projectId: null, status: "Pendiente", priority: "Media", userId: null, dateline: "",
}

export function TasksSection({ tasks, projects, members, onAdd, onUpdate, onDelete }: TasksSectionProps) {
  const [createOpen, setCreateOpen] = useState(false)
  const [editTask, setEditTask] = useState<Task | null>(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [loading, setLoading] = useState(false)
  const [alert, setAlert] = useState("")
  const [page, setPage] = useState(1)
  const [datePickerOpen, setDatePickerOpen] = useState(false)
  const [editDatePickerOpen, setEditDatePickerOpen] = useState(false)

  const totalPages = Math.ceil(tasks.length / ITEMS_PER_PAGE)
  const paginated = tasks.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

  const showAlert = (msg: string) => {
    setAlert(msg)
    setTimeout(() => setAlert(""), 3000)
  }

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.description) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    onAdd(form)
    setLoading(false)
    setForm(EMPTY_FORM)
    setCreateOpen(false)
    showAlert("Tarea creada exitosamente.")
    setPage(Math.ceil((tasks.length + 1) / ITEMS_PER_PAGE))
  }

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editTask) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 600))
    onUpdate(editTask)
    setLoading(false)
    setEditTask(null)
    showAlert("Tarea actualizada correctamente.")
  }

  const handleDelete = (t: Task) => {
    onDelete(t.id)
    const newTotal = tasks.length - 1
    const newMaxPage = Math.ceil(newTotal / ITEMS_PER_PAGE) || 1
    if (page > newMaxPage) setPage(newMaxPage)
    showAlert(`Tarea eliminada.`)
  }

  const TaskForm = ({ data, onChange, onSubmit, dateOpen, setDateOpen }: {
    data: Omit<Task, "id"> | Task
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onChange: (d: any) => void
    onSubmit: (e: React.FormEvent) => void
    dateOpen: boolean
    setDateOpen: (v: boolean) => void
  }) => (
    <form onSubmit={onSubmit}>
      <div className="grid gap-4 py-4">
        <div className="grid gap-2">
          <Label>Descripción <span className="text-red-500">*</span></Label>
          <Input value={data.description} onChange={e => onChange({ ...data, description: e.target.value })} placeholder="Descripción de la tarea..." />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label>Estado</Label>
            <Select value={data.status} onValueChange={v => onChange({ ...data, status: v as Task["status"] })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Pendiente">Pendiente</SelectItem>
                <SelectItem value="En progreso">En progreso</SelectItem>
                <SelectItem value="Completado">Completado</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label>Prioridad</Label>
            <Select value={data.priority} onValueChange={v => onChange({ ...data, priority: v as Task["priority"] })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Baja">Baja</SelectItem>
                <SelectItem value="Media">Media</SelectItem>
                <SelectItem value="Alta">Alta</SelectItem>
                <SelectItem value="Urgente">Urgente</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label>Proyecto</Label>
            <Select value={data.projectId ? String(data.projectId) : "none"} onValueChange={v => onChange({ ...data, projectId: v === "none" ? null : Number(v) })}>
              <SelectTrigger><SelectValue placeholder="Sin asignar" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Sin asignar</SelectItem>
                {projects.map(p => <SelectItem key={p.id} value={String(p.id)}>{p.title}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label>Asignado a</Label>
            <Select value={data.userId ? String(data.userId) : "none"} onValueChange={v => onChange({ ...data, userId: v === "none" ? null : Number(v) })}>
              <SelectTrigger><SelectValue placeholder="Sin asignar" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Sin asignar</SelectItem>
                {members.map(m => <SelectItem key={m.userId} value={String(m.userId)}>{m.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="grid gap-2">
          <Label>Fecha límite (dateline)</Label>
          <Popover open={dateOpen} onOpenChange={setDateOpen}>
            <PopoverTrigger asChild>
              <Button variant="outline" className="justify-start text-left font-normal">
                <CalendarIcon className="mr-2 h-4 w-4" />
                {data.dateline ? format(new Date(data.dateline + "T00:00:00"), "PPP", { locale: es }) : "Seleccionar fecha"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={data.dateline ? new Date(data.dateline + "T00:00:00") : undefined}
                onSelect={d => {
                  onChange({ ...data, dateline: d ? format(d, "yyyy-MM-dd") : "" })
                  setDateOpen(false)
                }}
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>
      <DialogFooter>
        <Button type="button" variant="outline" onClick={() => { setCreateOpen(false); setEditTask(null) }}>Cancelar</Button>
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
            <Button><Plus className="mr-2 h-4 w-4" />Nueva Tarea</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[540px]">
            <DialogHeader>
              <DialogTitle>Crear Nueva Tarea</DialogTitle>
              <DialogDescription>Completa la información de la tarea.</DialogDescription>
            </DialogHeader>
            <TaskForm data={form} onChange={setForm as (d: typeof form) => void} onSubmit={handleCreate} dateOpen={datePickerOpen} setDateOpen={setDatePickerOpen} />
          </DialogContent>
        </Dialog>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableCaption>
            {tasks.length} tareas en total · Página {page} de {totalPages || 1}
          </TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[40px]"><Checkbox /></TableHead>
              <TableHead>Descripción</TableHead>
              <TableHead>Proyecto</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Prioridad</TableHead>
              <TableHead>Asignado</TableHead>
              <TableHead>Fecha límite</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginated.map(task => (
              <TableRow key={task.id}>
                <TableCell><Checkbox /></TableCell>
                <TableCell className="font-medium max-w-[180px] truncate">{task.description}</TableCell>
                <TableCell className="text-muted-foreground text-sm">
                  {projects.find(p => p.id === task.projectId)?.title ?? "—"}
                </TableCell>
                <TableCell><Badge variant={statusVariant(task.status)}>{task.status}</Badge></TableCell>
                <TableCell><Badge variant={priorityVariant(task.priority)}>{task.priority}</Badge></TableCell>
                <TableCell className="text-sm">
                  {members.find(m => m.userId === task.userId)?.name.split(" ")[0] ?? "—"}
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">{task.dateline}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="sm" onClick={() => setEditTask(task)}><Pencil className="h-3 w-3" /></Button>
                    <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive" onClick={() => handleDelete(task)}><Trash2 className="h-3 w-3" /></Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {paginated.length === 0 && (
              <TableRow>
                <TableCell colSpan={8} className="text-center text-muted-foreground py-6">No hay tareas.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {totalPages > 1 && (
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious text="Anterior" onClick={() => setPage(p => Math.max(1, p - 1))} aria-disabled={page === 1} className={page === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"} />
            </PaginationItem>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
              <PaginationItem key={n}>
                <PaginationLink isActive={n === page} onClick={() => setPage(n)} className="cursor-pointer">{n}</PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext text="Siguiente" onClick={() => setPage(p => Math.min(totalPages, p + 1))} aria-disabled={page === totalPages} className={page === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"} />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}

      {/* Edit Dialog */}
      <Dialog open={!!editTask} onOpenChange={() => setEditTask(null)}>
        <DialogContent className="sm:max-w-[540px]">
          <DialogHeader>
            <DialogTitle>Editar Tarea</DialogTitle>
          </DialogHeader>
          {editTask && (
            <TaskForm data={editTask} onChange={setEditTask as (d: typeof editTask) => void} onSubmit={handleUpdate} dateOpen={editDatePickerOpen} setDateOpen={setEditDatePickerOpen} />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
