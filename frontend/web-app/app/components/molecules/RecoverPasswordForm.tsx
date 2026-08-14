import { Label } from '../atoms/Label'
import { Input } from '../atoms/Input'
import { Button } from '../atoms/Button'
import { User, Mail } from "lucide-react";

export default function RecoverPasswordForm() {
  return (
    <form className="space-y-4">
      <div>
        <Label htmlFor="email">Usuario</Label>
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
      <div>
        <Label htmlFor="email">Correo</Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="Correo electrónico"
            autoComplete="email"
            required
            className="pl-10"
          />
        </div>

      </div>
      <Button type="submit">Recuperar contraseña</Button>
    </form>
  )
}
