"use client";
import React from "react";
import { TabKey } from "../../page";

type ViewInvoicePageProps = {
  setActiveTab: (tab: TabKey) => void;
}

export default function ViewInvoicePage({ setActiveTab }: ViewInvoicePageProps) {
  const resources = [
    { name: "Achyut Nagabhairava", days: 31, rate: 4500.0, total: 4500.0 },
    { name: "Durga Rao Rajavaramapu", days: 31, rate: 4500.0, total: 4500.0 },
    { name: "Jahnavi Guntupalli", days: 31, rate: 4500.0, total: 4500.0 },
    { name: "Jaymin Patel", days: 30, rate: 5000.0, total: 4838.71 },
    { name: "Karthik Sairam Vasali", days: 31, rate: 4500.0, total: 4500.0 },
    { name: "Laxmikanth Guram", days: 31, rate: 4500.0, total: 4500.0 },
    { name: "Mukthahan Shaik", days: 31, rate: 5000.0, total: 5000.0 },
    { name: "Poorva Gupta", days: 31, rate: 5000.0, total: 5000.0 },
    { name: "Srinivas Garimella", days: 31, rate: 5500.0, total: 5500.0 },
    { name: "Suresh Rathibandi", days: 31, rate: 4500.0, total: 4500.0 },
    { name: "Tharun Aadi R", days: 30.5, rate: 4500.0, total: 4427.42 },
  ];

  const grandTotal = "51,766.13";

  return (
    <div style={styles.page}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h2 style={styles.headerTitle}>Invoice Details</h2>
          <p style={styles.headerSub}>
            Complete invoice information without GST
          </p>
        </div>
      </div>

      {/* Back Button */}
      <div style={styles.backContainer}>
        <button 
        onClick={() => setActiveTab("Invoice")}
        style={styles.backBtn}>← Back to Invoices</button>
      </div>

      {/* Invoice Info Section */}
      <div style={styles.infoCard}>
        <div style={styles.field}>
          <label style={styles.label}>Invoice Number</label>
          <input value="TP/ADT/2601" readOnly style={styles.input} />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Invoice Date</label>
          <input value="02/10/2026" readOnly style={styles.input} />
        </div>
      </div>

      {/* Table */}
      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHead}>
              <th>Resource Name</th>
              <th>Days/Hours</th>
              <th>Rate ($)</th>
              <th>Total ($)</th>
            </tr>
          </thead>

          <tbody>
            {resources.map((r, index) => (
              <tr key={index} style={styles.row}>
                <td>{r.name}</td>
                <td style={styles.center}>{r.days}</td>
                <td style={styles.right}>{r.rate.toFixed(2)}</td>
                <td style={styles.right}>{r.total.toFixed(2)}</td>
              </tr>
            ))}

            {/* Grand Total Row */}
            <tr style={styles.totalRow}>
              <td colSpan={3} style={styles.totalLabel}>
                GRAND TOTAL
              </td>
              <td style={styles.totalValue}>{grandTotal}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Download Button */}
      <div style={styles.downloadContainer}>
        <button style={styles.downloadBtn}>⬇ Download PDF</button>
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  page: {
    padding: 20,
    background: "#f4f6f9",
    minHeight: "100vh",
  },

  header: {
    background: "linear-gradient(to right, #6f42c1, #4e81df)",
    padding: "20px 25px",
    borderRadius: 8,
    color: "white",
    marginBottom: 20,
  },

  headerTitle: {
    margin: 0,
    fontSize: 20,
    fontWeight: 600,
  },

  headerSub: {
    margin: 0,
    fontSize: 12,
    opacity: 0.9,
  },

  backContainer: {
    marginBottom: 15,
  },

  backBtn: {
    background: "#f1f3f5",
    border: "1px solid #ddd",
    padding: "6px 12px",
    borderRadius: 6,
    cursor: "pointer",
  },

  infoCard: {
    display: "flex",
    gap: 20,
    background: "#f8f9fa",
    padding: 20,
    borderRadius: 8,
    marginBottom: 20,
  },

  field: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },

  label: {
    fontSize: 13,
    marginBottom: 5,
    fontWeight: 500,
  },

  input: {
    padding: "8px 10px",
    borderRadius: 6,
    border: "1px solid #ddd",
    background: "#fff",
  },

  tableWrapper: {
    background: "#fff",
    borderRadius: 8,
    overflow: "hidden",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  tableHead: {
    background: "linear-gradient(to right, #6f42c1, #4e81df)",
    color: "#fff",
    textAlign: "left",
    height: 45,
  },

  row: {
    borderBottom: "1px solid #eee",
    height: 40,
  },

  center: {
    textAlign: "center",
  },

  right: {
    textAlign: "right",
    paddingRight: 15,
  },

  totalRow: {
    background: "linear-gradient(to right, #6f42c1, #4e81df)",
    color: "white",
    fontWeight: 600,
    height: 45,
  },

  totalLabel: {
    textAlign: "right",
    paddingRight: 15,
  },

  totalValue: {
    textAlign: "right",
    paddingRight: 15,
  },

  downloadContainer: {
    marginTop: 25,
    textAlign: "center",
  },

  downloadBtn: {
    background: "#6f42c1",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: 6,
    cursor: "pointer",
  },
};