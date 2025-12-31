"use client"

import React from "react"
import { PDFViewer, PDFDownloadLink } from "@react-pdf/renderer"
import { InvoicePDF } from "./invoice-pdf"
import { X, Download, Loader2 } from "lucide-react"

interface Props {
  isOpen: boolean;
  onClose: () => void;
  data: any;
}

export function InvoiceModal({ isOpen, onClose, data }: Props) {
  if (!isOpen || !data) return null;

  const invoicePayload = {
    invoice_no: data.invoice_data.number,
    date: data.invoice_data.date,
    customer: data.invoice_data.customer,
    car: {
      title: data.car_data.title,
      vin: data.car_data.vin,
      price: data.car_data.price
    }
  };

  return (
    <div className="fixed inset-0 z-100 flex flex-col bg-black">
      <div className="flex items-center justify-between p-4 bg-zinc-900 text-white border-b border-white/10">
        <div className="flex flex-col">
          <h2 className="text-lg font-bold uppercase tracking-tighter">Invoice Preview</h2>
          <span className="text-xs text-zinc-400 font-mono">{invoicePayload.invoice_no}</span>
        </div>
        <button 
          onClick={onClose} 
          className="p-2 hover:bg-white/10 rounded-full transition-colors cursor-pointer"
        >
          <X className="size-6" />
        </button>
      </div>

      <div className="flex-1 bg-zinc-800">
        <PDFViewer width="100%" height="100%" className="border-none shadow-2xl">
          <InvoicePDF data={invoicePayload} />
        </PDFViewer>
      </div>

      <div className="p-8 bg-zinc-900 flex justify-center border-t border-white/10">
        <PDFDownloadLink
          document={<InvoicePDF data={invoicePayload} />}
          fileName={`Invoice_${invoicePayload.invoice_no}.pdf`}
          className="flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-10 py-4 rounded-2xl font-black transition-all active:scale-95 shadow-xl shadow-rose-600/20 cursor-pointer"
        >
          {({ loading }) => (
            <>
              {loading ? <Loader2 className="size-5 animate-spin" /> : <Download className="size-5" />}
              {loading ? "PREPARING..." : "DOWNLOAD PDF INVOICE"}
            </>
          )}
        </PDFDownloadLink>
      </div>
    </div>
  )
}