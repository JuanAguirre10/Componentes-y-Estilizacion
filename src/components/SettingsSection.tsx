"use client"

import { useState } from "react"
import { Save } from "lucide-react"
import { Spinner } from "@/components/ui/spinner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { AppSettings } from "@/lib/types"

interface SettingsSectionProps {
  settings: AppSettings
  onSave: (s: AppSettings) => void
}

export function SettingsSection({ settings, onSave }: SettingsSectionProps) {
  const [form, setForm] = useState<AppSettings>(settings)
  const [loading, setLoading] = useState(false)
  const [alert, setAlert] = useState<{ type: "success" | "error"; msg: string } | null>(null)

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    onSave(form)
    setLoading(false)
    setAlert({ type: "success", msg: "Configuración guardada exitosamente." })
    setTimeout(() => setAlert(null), 3000)
  }

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-2xl">
      {alert && (
        <Alert className={alert.type === "success" ? "border-primary/30 bg-primary/5" : "border-destructive/30 bg-destructive/5"}>
          <AlertDescription className={alert.type === "success" ? "text-primary font-medium" : "text-destructive font-medium"}>
            {alert.msg}
          </AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Notificaciones</CardTitle>
          <CardDescription>Controla cómo y cuándo recibes alertas.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Notificaciones en app</p>
              <p className="text-xs text-muted-foreground">Recibe notificaciones dentro de la plataforma</p>
            </div>
            <Switch checked={form.notifications} onCheckedChange={v => setForm({ ...form, notifications: v })} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Alertas por email</p>
              <p className="text-xs text-muted-foreground">Recibe actualizaciones importantes por correo</p>
            </div>
            <Switch checked={form.emailAlerts} onCheckedChange={v => setForm({ ...form, emailAlerts: v })} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Preferencias regionales</CardTitle>
          <CardDescription>Idioma y zona horaria de tu cuenta.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label>Idioma</Label>
            <Select value={form.language} onValueChange={v => setForm({ ...form, language: v })}>
              <SelectTrigger className="w-64">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="es">Español</SelectItem>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="pt">Português</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label>Zona horaria</Label>
            <Select value={form.timezone} onValueChange={v => setForm({ ...form, timezone: v })}>
              <SelectTrigger className="w-64">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="America/Lima">America/Lima (UTC-5)</SelectItem>
                <SelectItem value="America/Bogota">America/Bogota (UTC-5)</SelectItem>
                <SelectItem value="America/Santiago">America/Santiago (UTC-4)</SelectItem>
                <SelectItem value="America/Buenos_Aires">America/Buenos Aires (UTC-3)</SelectItem>
                <SelectItem value="America/New_York">America/New York (UTC-5)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Seguridad y privacidad</CardTitle>
          <CardDescription>Opciones de seguridad para tu cuenta.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Autenticación de dos factores</p>
              <p className="text-xs text-muted-foreground">Aumenta la seguridad de tu cuenta</p>
            </div>
            <Switch checked={form.twoFactor} onCheckedChange={v => setForm({ ...form, twoFactor: v })} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Perfil público</p>
              <p className="text-xs text-muted-foreground">Permite que otros vean tu perfil</p>
            </div>
            <Switch checked={form.profilePublic} onCheckedChange={v => setForm({ ...form, profilePublic: v })} />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button type="submit" disabled={loading} size="lg">
          {loading
            ? <><Spinner className="mr-2" />Guardando...</>
            : <><Save className="mr-2 h-4 w-4" />Guardar Configuración</>
          }
        </Button>
      </div>
    </form>
  )
}
