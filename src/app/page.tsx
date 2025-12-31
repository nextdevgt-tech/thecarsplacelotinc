"use client"

import React, { useState } from "react"
import { HeaderPublic } from "@/components/layout/header-public"
import { CarView } from "@/components/cars/view"

import { InventorySection } from "@/components/home/inventory"
import { ServicesSection } from "@/components/home/services"
import { AboutSection } from "@/components/home/about"
import { ContactSection } from "@/components/home/contact"

export default function Home() {
  const [selectedCar, setSelectedCar] = useState<any | null>(null)

  return (
    <div className="bg-background text-foreground h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth">
      <HeaderPublic />
      
      <main className="w-full">
        <InventorySection onSelectCar={setSelectedCar} />
        <ServicesSection />
        <AboutSection />
        <ContactSection />
      </main>

      <CarView 
        data={selectedCar} 
        isOpen={!!selectedCar} 
        onClose={() => setSelectedCar(null)} 
      />
    </div>
  )
}