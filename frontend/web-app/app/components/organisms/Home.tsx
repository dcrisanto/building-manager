import Link from "next/link";
import { Button } from "../atoms/Button";
import Logo from "../atoms/Logo";

export default function Home() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-linear-to-br from-[#00695C] to-[#009688] px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-2xl">
        <Logo />
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-neutral-800">
          Resident
        </h1>
        <p className="mt-4 text-xl font-medium text-neutral-700">
          Bienvenido a Building Manager
        </p>
        <Link href="/login" className="mt-6 block">
          <Button className="hover:bg-[#00897B]">Iniciar sesión</Button>
        </Link>
      </div>
    </section>
  );
}
