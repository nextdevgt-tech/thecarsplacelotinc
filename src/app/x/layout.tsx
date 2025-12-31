import { Header } from "@/components/layout/header"
import { NavDock } from "@/components/layout/nav-dock"

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Header />

      <main className="mx-auto px-4 pt-24 pb-32 sm:px-6 lg:px-8">
        {children}
      </main>

      <NavDock />
    </div>
  )
}