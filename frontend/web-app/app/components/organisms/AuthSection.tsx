import Logo from '../atoms/Logo'
import LoginForm from '../molecules/LoginForm'

export default function AuthSection() {
  return (
    <section className="flex flex-col flex-1 gap-4 items-center justify-center px-4 bg-background">
      <div className="space-y-1 text-center">
        <h1 className="text-2xl font-semibold text-white uppercase">
          Resident
        </h1>
        <Logo 
        src = "/images/logoWhite.svg"
        />
      </div>
      <div className="w-full max-w-sm space-y-6 rounded-lg border border-neutral-200 bg-white p-8 shadow-sm">
        <LoginForm />
        <div className="flex justify-between text-sm text-neutral-600">
          <a href="/recoverPassword">¿Olvidaste tu contraseña?</a>
          <a href="/register">Registrarme</a>
        </div>
      </div>
    </section>

  )
}
