"use client"

import React, { useState, useEffect } from "react"
import { Search, Filter, CarFront } from "lucide-react"
import { motion } from "framer-motion"
import { AuroraText } from "@/components/ui/aurora-text"

const CAR_FOLDERS = ["1", "2", "3", "4", "5"] 

export function InventorySection({ onSelectCar }: { onSelectCar: (car: any) => void }) {
  const [cars, setCars] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    const loadCars = async () => {
      try {
        const loaded = await Promise.all(
          CAR_FOLDERS.map(async (id) => {
            const res = await fetch(`/cars/${id}/info.json`)
            return res.json()
          })
        )
        setCars(loaded)
      } catch (error) { console.error(error) }
    }
    loadCars()
  }, [])

  const filteredCars = cars.filter(item => 
    item.car_data.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <section id="inventory" className="min-h-screen w-full snap-start flex flex-col pt-28 border-b border-border/40 bg-background overflow-x-hidden">
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 1.8, ease: "linear" }}
        className="flex flex-col items-center justify-center px-6 text-center lg:px-12 shrink-0"
      >
        <h1 className="max-w-4xl text-3xl sm:text-5xl lg:text-6xl font-black tracking-tighter uppercase leading-none text-foreground">
          {/* Solo tonos de rojo: desde rojo brillante hasta rojo oscuro profundo */}
          <AuroraText colors={["#ff0000", "#dc2626", "#991b1b", "#ef4444"]}>
            Premium Selection
          </AuroraText> 
          <br /> 
          <AuroraText 
            className="text-muted-foreground/50"
            colors={["#71717a", "#a1a1aa", "#52525b", "#3f3f46"]}
          >
            at The Cars Place.
          </AuroraText>
        </h1>
        
        <p className="mt-6 mb-10 max-w-lg text-sm sm:text-base text-muted-foreground/80 font-medium">
          Explore our curated inventory of vehicles. Each unit is documented and verified for transparency.
        </p>

        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-[10px] font-bold tracking-widest text-primary uppercase mb-6">
          <CarFront className="size-4" />
          Inventory 2025
        </div>

        <div className="flex w-full max-w-2xl items-center gap-2 rounded-2xl border border-border/50 bg-background/40 p-1.5 shadow-xl backdrop-blur-2xl focus-within:border-primary/50 transition-all">
          <div className="flex flex-1 items-center gap-3 px-4">
            <Search className="size-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search by name..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent py-3 text-sm outline-none text-foreground"
            />
          </div>
          <button className="rounded-xl bg-foreground px-6 py-3 text-xs font-bold text-background cursor-pointer hover:opacity-90 transition-opacity">
            <Filter className="size-3.5" />
          </button>
        </div>
      </motion.div>

      <div className="mt-10 px-6 pb-20 lg:px-12">
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 max-w-7xl mx-auto">
          {filteredCars.map((data, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 1.2, ease: "linear", delay: 0.2 * idx }}
              className="group relative flex flex-col overflow-hidden rounded-4xl border border-border/40 bg-card/30 backdrop-blur-sm transition-all hover:border-primary/30 cursor-pointer"
              onClick={() => onSelectCar(data)}
            >
              <div className="aspect-16/11 overflow-hidden relative border-b border-border/10">
                 <img 
                  src={data.car_data.images[0]} 
                  alt={data.car_data.title} 
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" 
                />
              </div>
              <div className="p-7">
                <span className={`text-lg font-bold uppercase tracking-widest ${data.car_data.status === "AVAILABLE" ? "text-emerald-500" : "text-rose-500"}`}>
                  {data.car_data.status}
                </span>
                <h3 className="text-lg font-bold uppercase tracking-tight truncate text-foreground">{data.car_data.title}</h3>
                <div className="flex items-center justify-between mt-6">
                  <span className="text-xl font-black text-foreground">{data.car_data.price}</span>
                  <button className="rounded-xl bg-foreground px-5 py-2.5 text-[11px] font-bold text-background uppercase transition-transform active:scale-95">
                    Details
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}