import { Label } from '../atoms/Label'
import { Input } from '../atoms/Input'
import { Button } from '../atoms/Button'
import { User, Lock, Mail, Home, Building2 } from "lucide-react"

export default function RegisterForm() {
  return (
    <form className="space-y-4">
      {/* Usuario */}
      <div>
        <Label htmlFor="username">Usuario</Label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <Input
            id="username"
            name="username"
            type="text"
            placeholder="Usuario"
            autoComplete="username"
            required
            className="pl-10"
          />
        </div>
      </div>

      {/* Contraseña */}
      <div>
        <Label htmlFor="password">Contraseña</Label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <Input
            id="password"
            name="password"
            type="password"
            placeholder="••••••••"
            autoComplete="new-password"
            required
            className="pl-10"
          />
        </div>
      </div>

      {/* Confirmar contraseña */}
      <div>
        <Label htmlFor="confirmPassword">Confirmar contraseña</Label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <Input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            placeholder="••••••••"
            autoComplete="new-password"
            required
            className="pl-10"
          />
        </div>
      </div>

      {/* Correo */}
      <div>
        <Label htmlFor="email">Correo electrónico</Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="tu@correo.com"
            autoComplete="email"
            required
            className="pl-10"
          />
        </div>
      </div>

      {/* Edificio */}
      <div>
        <Label htmlFor="building">Edificio</Label>
        <div className="relative">
          <Building2 className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <Input
            id="building"
            name="building"
            type="text"
            placeholder="Nombre del edificio"
            required
            className="pl-10"
          />
        </div>
      </div>

      {/* Apartamento */}
      <div>
        <Label htmlFor="apartment">Apartamento</Label>
        <div className="relative">
          <Home className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <Input
            id="apartment"
            name="apartment"
            type="text"
            placeholder="Número de apartamento"
            required
            className="pl-10"
          />
        </div>
      </div>

      {/* Botón principal */}
      <Button type="submit" className="w-full">
        Registrarme
      </Button>
    </form>
  )
}
