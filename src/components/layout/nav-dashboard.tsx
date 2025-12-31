"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Dock, DockIcon } from "@/components/ui/dock"
import { User, Settings, LogOut, Home } from "lucide-react"
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
import { logout } from "@/app/actions"
import Swal from "sweetalert2"

export function NavDashboard() {
  const pathname = usePathname()

  const isActive = (path: string) => {
    if (path === "/x") return pathname === "/x"
    return pathname.startsWith(path)
  }

  const ActiveDot = () => (
    <div className="absolute -bottom-2 h-1.5 w-1.5 rounded-full bg-primary transition-all shadow-[0_0_8px_rgba(var(--primary),0.6)]" />
  )

  const handleLogout = async () => {
    const isDark = document.documentElement.classList.contains("dark")

    const result = await Swal.fire({
      title: "¿Cerrar sesión?",
      text: "Se cerrará tu sesión actual.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: isDark ? "#3b82f6" : "#2563eb",
      cancelButtonColor: "#ef4444",
      confirmButtonText: "Sí, salir",
      cancelButtonText: "Cancelar",
      background: isDark ? "#09090b" : "#ffffff",
      color: isDark ? "#ffffff" : "#000000",
    })

    if (result.isConfirmed) {
      await logout()
    }
  }

  return (
    <div className="fixed bottom-8 left-0 right-0 z-50 flex justify-center pointer-events-none">
      <div className="pointer-events-auto">
        <Dock 
          direction="middle" 
          iconSize={35} 
          iconMagnification={52} 
          className="h-14 border-border/40 bg-background/60 backdrop-blur-md px-3 gap-2"
        >
          <Link href="/x">
            <DockIcon label="Dashboard">
              <div className="relative flex flex-col items-center justify-center h-full">
                <Home className={`size-5 transition-all duration-300 ${isActive('/x') ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`} />
                {isActive('/x') && <ActiveDot />}
              </div>
            </DockIcon>
          </Link>

          <Link href="/x/profile">
            <DockIcon label="Perfil">
              <div className="relative flex flex-col items-center justify-center h-full">
                <User className={`size-5 transition-all duration-300 ${isActive('/x/profile') ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`} />
                {isActive('/x/profile') && <ActiveDot />}
              </div>
            </DockIcon>
          </Link>

          <Link href="/x/settings">
            <DockIcon label="Ajustes">
              <div className="relative flex flex-col items-center justify-center h-full">
                <Settings className={`size-5 transition-all duration-300 ${isActive('/x/settings') ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`} />
                {isActive('/x/settings') && <ActiveDot />}
              </div>
            </DockIcon>
          </Link>

          <div className="mx-1 h-6 w-px bg-border/40 self-center" />

          <DockIcon label="Cambiar tema">
            <AnimatedThemeToggler />
          </DockIcon>

          <DockIcon label="Salir" onClick={handleLogout} className="group">
            <LogOut className="size-5 text-muted-foreground group-hover:text-destructive transition-colors duration-300" />
          </DockIcon>
        </Dock>
      </div>
    </div>
  )
}