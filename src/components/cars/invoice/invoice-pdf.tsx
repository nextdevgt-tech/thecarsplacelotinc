"use client"

import { Document, Page, Text, View, StyleSheet, Image } from "@react-pdf/renderer"

const styles = StyleSheet.create({
  page: { padding: 50, fontSize: 9, fontFamily: "Helvetica", color: "#000" },
  headerSection: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20 },
  logo: { width: 100 },
  companyInfo: { textAlign: "left", marginTop: 10, marginLeft: 10 },
  topRightTable: { width: 180, marginBottom: 10 },
  invLabel: { color: "#e11d48", fontSize: 10, fontWeight: "bold", textAlign: "right", marginBottom: 2 },
  dateBox: { flexDirection: "row", border: "1pt solid #000" },
  dateLabel: { width: "40%", padding: 3, borderRight: "1pt solid #000", textAlign: "center" },
  dateValue: { width: "60%", padding: 3, color: "#e11d48", textAlign: "center" },
  clientTable: { border: "1pt solid #000", marginBottom: 20 },
  tableRow: { flexDirection: "row", borderBottom: "1pt solid #000" },
  tableLabel: { width: 80, padding: 5, borderRight: "1pt solid #000", fontWeight: "bold" },
  tableValue: { flex: 1, padding: 5, color: "#e11d48" },
  mainTable: { border: "1pt solid #000", marginBottom: 20 },
  mainHeader: { flexDirection: "row", borderBottom: "1pt solid #000" },
  mainRow: { flexDirection: "row", borderBottom: "1pt solid #000", minHeight: 25 },
  colDesc: { width: "60%", borderRight: "1pt solid #000", padding: 5 },
  colUnit: { width: "20%", borderRight: "1pt solid #000", padding: 5 },
  colAmt: { width: "20%", padding: 5, textAlign: "right" },
  redText: { color: "#e11d48" },
  bottomGrid: { flexDirection: "row", justifyContent: "space-between" },
  warrantyBox: { width: "60%", border: "1pt solid #000", padding: 10, height: 100 },
  totalsTable: { width: "35%" },
  totalRow: { flexDirection: "row", marginBottom: -1 },
  totalBoxValue: { width: "50%", border: "1pt solid #000", padding: 5, textAlign: "right", color: "#e11d48" },
  totalBoxLabel: { width: "50%", padding: 5 },
  signatureSection: { flexDirection: "row", justifyContent: "space-between", marginTop: 60 },
  sigLine: { width: "40%", borderTop: "1pt solid #000", textAlign: "center", paddingTop: 5 },
  footer: { position: "absolute", bottom: 30, left: 0, right: 0, textAlign: "center", fontSize: 8 }
})

interface Props {
  data: {
    invoice_no: string;
    date: string;
    customer: { name: string; nit: string; address: string };
    car: { title: string; vin: string; price: string };
  }
}

export const InvoicePDF = ({ data }: Props) => {
  const cleanPrice = data?.car?.price ? data.car.price.replace('$', '') : "0.00";

  return (
    <Document>
      <Page size="LETTER" style={styles.page}>
        <View style={styles.headerSection}>
          <View>
            <Image src="/web-app-manifest-512x512.png" style={styles.logo} />
            <View style={styles.companyInfo}>
              <Text>3651 DANBURY ROAD</Text>
              <Text>BREWSTER, NY 10509</Text>
            </View>
          </View>
          <View style={styles.topRightTable}>
            <Text style={styles.invLabel}>INVOICE No. {data.invoice_no}</Text>
            <View style={styles.dateBox}>
              <Text style={styles.dateLabel}>DATE</Text>
              <Text style={styles.dateValue}>{data.date}</Text>
            </View>
          </View>
        </View>

        <View style={styles.clientTable}>
          <View style={styles.tableRow}>
            <Text style={styles.tableLabel}>BILL TO</Text>
            <Text style={styles.tableValue}>{data.customer.name} . NIT {data.customer.nit}</Text>
          </View>
          <View style={[styles.tableRow, { borderBottom: 0 }]}>
            <Text style={styles.tableLabel}>ADDRESS</Text>
            <Text style={styles.tableValue}>{data.customer.address}</Text>
          </View>
        </View>

        <View style={styles.mainTable}>
          <View style={styles.mainHeader}>
            <Text style={[styles.colDesc, { textAlign: 'center' }]}>DESCRIPTION</Text>
            <Text style={[styles.colUnit, { textAlign: 'center' }]}>UNIT PRICE</Text>
            <Text style={[styles.colAmt, { textAlign: 'center' }]}>AMOUNT</Text>
          </View>
          <View style={styles.mainRow}>
            <Text style={[styles.colDesc, styles.redText]}>{data.car.title} VIN# {data.car.vin}</Text>
            <Text style={styles.colUnit}></Text>
            <Text style={[styles.colAmt, styles.redText]}>{cleanPrice}</Text>
          </View>
          {[1, 2].map(i => (
            <View key={i} style={styles.mainRow}><Text style={styles.colDesc}/><Text style={styles.colUnit}/><Text style={styles.colAmt}/></View>
          ))}
        </View>

        <View style={styles.bottomGrid}>
          <View style={styles.warrantyBox}><Text>SOLD AS IS, NO WARRANTY</Text></View>
          <View style={styles.totalsTable}>
            {[
              { label: "SUB TOTAL", val: cleanPrice },
              { label: "COMISSION", val: "" },
              { label: "TAX", val: "" },
              { label: "DOCUMENTARY FEE", val: "" },
              { label: "TOTAL", val: cleanPrice }
            ].map((row, idx) => (
              <View key={idx} style={styles.totalRow}>
                <View style={styles.totalBoxValue}><Text>{row.val}</Text></View>
                <View style={styles.totalBoxLabel}><Text>{row.label}</Text></View>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.signatureSection}>
          <Text style={styles.sigLine}>BUYER SIGNATURE</Text>
          <Text style={styles.sigLine}>SELLER SIGNATURE</Text>
        </View>

        <Text style={styles.footer}>
          3651 Danbury Road Brewster, NY 10509, Used Automobile Dealer tel. +1 (845) 309-7936.
        </Text>
      </Page>
    </Document>
  );
};