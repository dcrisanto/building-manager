import Logo from '../atoms/Logo'
import RecoverPasswordForm from '../molecules/RecoverPasswordForm'

export default function RecoverPasswordSection() {
    return (
        <section className="flex flex-col flex-1 gap-4 items-center justify-center px-4 bg-background">
            <div className="space-y-2 text-center">
                <h1 className="text-2xl font-semibold text-white uppercase">
                    Resident
                </h1>
                <Logo
                    src="/images/logoWhite.svg"
                />
                <p className='text-white'>¿Olvidaste tu contraseña?</p>
            </div>
            <div className="w-full max-w-sm space-y-6 rounded-lg border border-neutral-200 bg-white p-8 shadow-sm">
                <RecoverPasswordForm />
                <div className='text-center'>
                    <a href="/login">Volver</a>
                </div>
            </div>
        </section>
    )
}
