"use client"

import React from "react"

export function Dashboard() {
  return (
    <div className="space-y-2">
      <div className="flex flex-col gap-2">
        <h1 className="text-lg font-bold tracking-tighter text-foreground">
          Panel de Control
        </h1>
        <p className="text-xs text-muted-foreground">
          Bienvenido a la gestión de tu organización.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="h-32 rounded-xl border border-border bg-card/50" />
        <div className="h-32 rounded-xl border border-border bg-card/50" />
        <div className="h-32 rounded-xl border border-border bg-card/50" />
        <div className="h-32 rounded-xl border border-border bg-card/50" />
      </div>
    </div>
  )
}