"use client"

import React, { useState } from "react"
import Image from "next/image"
import { X, FileText, Copy, Check } from "lucide-react"
import { InvoiceModal } from "@/components/cars/invoice/invoice-modal"

interface CarViewProps {
  data: any 
  isOpen: boolean
  onClose: () => void
}

export function CarView({ data, isOpen, onClose }: CarViewProps) {
  const [activeImage, setActiveImage] = useState(0)
  const [isInvoiceOpen, setIsInvoiceOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  if (!isOpen || !data) return null

  const car = data.car_data

  const copyToClipboard = () => {
    navigator.clipboard.writeText(car.vin)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      <div className="fixed inset-0 z-60 flex items-center justify-center p-4 overflow-y-auto">
        <div className="absolute inset-0 bg-background/60 backdrop-blur-xl" onClick={onClose} />
        
        <div className="relative w-full max-w-5xl overflow-hidden rounded-4xl border border-border/50 bg-background/60 backdrop-blur-xl shadow-2xl my-auto">
          <button onClick={onClose} className="absolute right-6 top-6 z-20 rounded-full bg-background/50 p-2 border border-border/50 cursor-pointer hover:bg-background transition-colors">
            <X className="size-5" />
          </button>

          <div className="grid lg:grid-cols-12">
            <div className="lg:col-span-7 p-6 sm:p-8">
              <div className="relative aspect-3/4 w-full overflow-hidden rounded-3xl bg-muted border border-border/50 shadow-sm">
                <Image 
                  src={car.images[activeImage]} 
                  alt="Background Blur" 
                  fill 
                  className="object-cover blur-sm opacity-90 scale-110"
                />
                <Image 
                  src={car.images[activeImage]} 
                  alt={car.title} 
                  fill 
                  className="object-contain relative z-10" 
                  priority 
                />
              </div>
              
              <div className="mt-4 grid grid-cols-5 gap-3">
                {car.images.map((img: string, idx: number) => (
                  <button 
                    key={idx} 
                    onClick={() => setActiveImage(idx)} 
                    className={`relative aspect-square overflow-hidden rounded-2xl border-2 transition-all cursor-pointer ${activeImage === idx ? "border-primary scale-105" : "border-transparent opacity-70 hover:opacity-100"}`}
                  >
                    <Image src={img} alt={`${car.title} ${idx}`} fill className="object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 border-l border-border/50 bg-card/20">
              <div className="space-y-6">
                <div className="space-y-3">
                  <span className={`inline-flex items-center rounded-full px-4 py-1 text-lg font-black uppercase border ${car.status === "AVAILABLE" ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : "bg-red-500/10 text-red-500 border-red-500/20"}`}>
                    {car.status}
                  </span>
                  <h2 className="text-3xl font-black tracking-tighter uppercase italic leading-none text-foreground">{car.title}</h2>
                  <p className="text-3xl font-mono font-black text-primary tracking-tighter">{car.price}</p>
                </div>

                <div className="space-y-5 pt-8 border-t border-border/40">
                  <div className="flex flex-col gap-1">
                    <span className="text-10 font-bold uppercase tracking-widest text-muted-foreground">Model Year</span>
                    <p className="text-sm font-bold uppercase text-foreground">{car.model}</p>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-10 font-bold uppercase tracking-widest text-muted-foreground">VIN Identifier</span>
                    <div className="flex items-center justify-between bg-background/50 p-4 rounded-2xl border border-border/50">
                      <p className="font-mono text-xs text-foreground truncate font-medium uppercase select-all">
                        {car.vin}
                      </p>
                      <button 
                        onClick={copyToClipboard}
                        className="ml-2 p-1 hover:bg-muted rounded-md transition-colors text-muted-foreground hover:text-foreground cursor-pointer"
                        title="Copy VIN"
                      >
                        {copied ? (
                          <Check className="size-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="size-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <button 
                  onClick={() => setIsInvoiceOpen(true)} 
                  className="flex w-full items-center justify-center gap-3 rounded-2xl bg-foreground py-5 text-11 font-black text-background transition-all hover:opacity-90 active:scale-95 cursor-pointer uppercase tracking-widest shadow-xl shadow-foreground/10"
                >
                  <FileText className="size-4" />
                    Invoice
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <InvoiceModal 
        isOpen={isInvoiceOpen} 
        onClose={() => setIsInvoiceOpen(false)} 
        data={data} 
      />
    </>
  )
}