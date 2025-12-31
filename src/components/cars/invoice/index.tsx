"use client"

import { pdf } from "@react-pdf/renderer"
import { InvoicePDF } from "./invoice-pdf"
import { saveAs } from "file-saver"

const DEALER_INVOICE_DATA = {
  invoice_no: "INV2512-0032",
  date: "DECEMBER 23 2025",
  customer: {
    name: "IDIANA ROCIO MARROQUIN MATEO DE RAMIREZ",
    nit: "56790589",
    address: "ALDEA EL CEDRO MORALES IZABAL, GUATEMALA."
  }
}

export const generateInvoice = async (car: { title: string; vin: string; price: string }) => {
  const blob = await pdf(
    <InvoicePDF 
      data={{
        invoice_no: DEALER_INVOICE_DATA.invoice_no,
        date: DEALER_INVOICE_DATA.date,
        customer: {
          name: DEALER_INVOICE_DATA.customer.name,
          nit: DEALER_INVOICE_DATA.customer.nit,
          address: DEALER_INVOICE_DATA.customer.address
        },
        car: {
          title: car.title,
          vin: car.vin,
          price: car.price
        }
      }} 
    />
  ).toBlob()
  
  saveAs(blob, `Invoice_${DEALER_INVOICE_DATA.invoice_no}.pdf`)
}