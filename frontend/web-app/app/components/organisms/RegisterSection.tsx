import React from 'react'
import RegisterForm from '../molecules/RegisterForm'
import Logo from '../atoms/Logo'

export default function RegisterSection() {
    return (
        <section className="flex flex-col flex-1 gap-4 items-center justify-center px-4 bg-background">
            <div className="flex justify-center items-center gap-2">
                  <Logo
                    src="/images/logoWhite.svg"
                />
                <h1 className="text-2xl font-semibold text-white uppercase">
                    Resident
                </h1>
            </div>
            <div className="w-full max-w-sm space-y-6 rounded-lg border border-neutral-200 bg-white p-8 shadow-sm">
                <RegisterForm />
                <div className='text-center'>
                    <a href="/login">Volver</a>
                </div>
            </div>
        </section>
    )
}
