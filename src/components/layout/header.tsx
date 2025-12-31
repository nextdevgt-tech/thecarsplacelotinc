"use client"

import Link from "next/link"
import { useUserSesion } from "@/hooks/users/useUserSesion"
import { useWorkspace } from "@/hooks/workspaces/useWorkspace"

export function Header() {
  const { name, workspace_id, loading: userLoading } = useUserSesion()
  const { nombre, loading: wsLoading } = useWorkspace(workspace_id)

  const isLoading = userLoading || wsLoading
  const initial = name ? name.trim().charAt(0).toUpperCase() : "X"
  const workspaceDisplayName = nombre || "Workspace Default"

  return (
    <header className="fixed top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <Link href="/x" className="text-xl font-bold tracking-tighter text-foreground">
            tenantGT
          </Link>
        </div>
        
        <div className="flex items-center gap-3">
          {!isLoading ? (
            <>
              <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded-md">
                {workspaceDisplayName}
              </span>

              <div className="relative group">
                <div 
                  className="h-8 w-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-xs font-bold text-primary uppercase cursor-pointer transition-transform hover:scale-110 active:scale-95"
                >
                  {initial}
                </div>

                <div className="absolute right-0 top-10 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-[10px] font-medium text-background opacity-0 transition-opacity group-hover:opacity-100 pointer-events-none shadow-lg z-50">
                  {name || "Usuario"}
                  <div className="absolute -top-1 right-3 h-2 w-2 rotate-45 bg-foreground" />
                </div>
              </div>
            </>
          ) : (
            <div className="h-8 w-24 animate-pulse rounded-md bg-muted" />
          )}
        </div>
      </div>
    </header>
  )
}