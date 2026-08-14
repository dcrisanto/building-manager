import { Label } from '../atoms/Label'
import { Input } from '../atoms/Input'
import { Button } from '../atoms/Button'
import { User, Lock } from "lucide-react";
import { FcGoogle } from "react-icons/fc"
import { FaFacebook } from "react-icons/fa";

export default function LoginForm() {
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
        <Label htmlFor="password">Contraseña</Label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <Input
            id="password"
            name="password"
            type="password"
            placeholder="••••••••"
            autoComplete="current-password"
            required
            className="pl-10"
          />
        </div>
      </div>
      <div className='flex gap-4'>
        {/* Facebook */}
        <Button
          type="button"
          className="w-full flex items-center justify-center space-x-2 bg-[#1877F2] hover:bg-[#145DBF] text-white"
        >
          <FaFacebook className="h-5 w-5" />
        </Button>

        {/* Google */}
        <Button
          type="button"
          className="w-full flex items-center justify-center space-x-2 border border-neutral-300 bg-white hover:bg-neutral-100 text-neutral-700"
        >
          <FcGoogle className="h-5 w-5" />
        </Button>
      </div>
    </form>
  )
}
