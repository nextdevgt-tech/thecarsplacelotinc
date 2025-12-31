"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, CarFront, Info, PhoneCall, LayoutGrid, LogIn } from "lucide-react"
import { cn } from "@/lib/utils"
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
import { AuroraText } from "@/components/ui/aurora-text"

export function HeaderPublic() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { href: "#inventory", label: "Inventory", icon: CarFront },
    { href: "#services", label: "Services", icon: LayoutGrid },
    { href: "#about", label: "About Us", icon: Info },
    { href: "#contact", label: "Contact", icon: PhoneCall },
  ]

  return (
    <>
      <header className="fixed top-0 z-50 w-full border-b border-border/50 bg-background/60 backdrop-blur-xl transition-all">
        <div className="mx-auto flex h-20 items-center justify-between px-6 lg:px-12">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-3 transition-transform hover:scale-105 active:scale-95">
              <div className="relative h-14 w-14 overflow-hidden rounded-xl shadow-lg border border-border/50">
                <Image
                  src="/web-app-manifest-512x512.png"
                  alt="The Cars Place Logo"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-xl font-black tracking-tighter text-foreground uppercase">
                  <AuroraText colors={["#ff0000", "#dc2626", "#991b1b", "#ef4444"]}>
                    The Cars Place
                  </AuroraText>
                </span>
                <span className="text-[10px] font-bold text-muted-foreground tracking-[0.2em] uppercase">
                  Lot INC
                </span>
              </div>
            </Link>
          </div>
          
          <div className="hidden lg:flex items-center gap-8">
            <nav className="flex items-center gap-8 border-r border-border/50 pr-8">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} className="text-sm font-bold text-muted-foreground hover:text-foreground transition-colors relative group">
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-primary transition-all group-hover:w-full" />
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-4">
              <AnimatedThemeToggler />
              <Link href="/login" className="flex items-center gap-2 rounded-xl bg-foreground px-5 py-2.5 text-xs font-bold text-background transition-all hover:opacity-90">
                <LogIn className="size-4" />
                Sign In
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <AnimatedThemeToggler />
            <button onClick={() => setIsOpen(!isOpen)} className="flex items-center justify-center rounded-xl p-2.5 text-foreground hover:bg-muted/50 border border-border/50">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      <div className={cn("fixed inset-0 z-40 bg-background/40 backdrop-blur-sm lg:hidden transition-opacity", isOpen ? "opacity-100" : "opacity-0 pointer-events-none")} onClick={() => setIsOpen(false)} />
      
      <aside className={cn("fixed right-0 top-0 z-45 h-full w-4/5 max-w-xs bg-background/60 backdrop-blur-xl border-l border-border/50 p-8 shadow-2xl lg:hidden transition-transform duration-500", isOpen ? "translate-x-0" : "translate-x-full")}>
        <div className="mt-20 flex flex-col h-[calc(100vh-120px)]">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="flex items-center gap-4 rounded-2xl p-4 text-base font-bold text-foreground hover:bg-primary/10 transition-all border border-transparent hover:border-primary/20">
                <div className="rounded-lg bg-muted/50 p-2"><link.icon className="h-5 w-5" /></div>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </aside>
    </>
  )
}