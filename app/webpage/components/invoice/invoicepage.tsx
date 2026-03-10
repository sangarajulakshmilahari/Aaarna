"use client";
import React, { useEffect, useState } from "react";
import { TabKey } from "../../page";

type InvoicePageProps = {
  setActiveTab: (tab: TabKey) => void;
};

interface Invoice {
  InvoiceId: number;
  CustomerName: string;
  StartDate: string;
  ServicePeriod: string;
  InvoiceIdentifier: string;
  TotalAmount: number;
}

interface CustomerFilter {
  CustomerName: string;
  StartDate: string;
  ServicePeriod: string;
}

export default function InvoicePage({ setActiveTab }: InvoicePageProps) {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [customers, setCustomers] = useState<CustomerFilter[]>([]);

  const [customerFilter, setCustomerFilter] = useState("ALL");
  const [startDateFilter, setStartDateFilter] = useState("");
  const [endDateFilter, setEndDateFilter] = useState("");


  // Get last month end date and 12 months back start date
const getDefaultAllCustomerDates = () => {
  const today = new Date();

  // Last month end
  const lastMonthEnd = new Date(today.getFullYear(), today.getMonth(), 0);

  // 12 months before lastMonthEnd
  const twelveMonthsBack = new Date(
    lastMonthEnd.getFullYear() - 1,
    lastMonthEnd.getMonth() + 1,
    1
  );

  return {
    start: twelveMonthsBack.toISOString().split("T")[0],
    end: lastMonthEnd.toISOString().split("T")[0],
  };
};

const handleReset = () => {
  setCustomerFilter("ALL");

  const defaults = getDefaultAllCustomerDates();
  setStartDateFilter(defaults.start);
  setEndDateFilter(defaults.end);
};


  useEffect(() => {
  let start = startDateFilter;
  let end = endDateFilter;

  // When ALL customers selected
  if (customerFilter === "ALL") {
    if (!startDateFilter && !endDateFilter) {
      const defaults = getDefaultAllCustomerDates();
      start = defaults.start;
      end = defaults.end;

      setStartDateFilter(start);
      setEndDateFilter(end);
    }
  }

  let url = `/api/invoices?customer=${customerFilter}`;

  if (start && end) {
    url += `&startDate=${start}&endDate=${end}`;
  }

  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      setInvoices(data.invoices);
      setCustomers(data.customers);

      // When specific customer selected → auto-fill from DB
      if (customerFilter !== "ALL") {
        const selected = data.customers.find(
          (c: CustomerFilter) => c.CustomerName === customerFilter
        );

        if (selected) {
          setStartDateFilter(selected.StartDate);
          setEndDateFilter(selected.ServicePeriod);
        }
      }
    })
    .catch(console.error);

}, [customerFilter, startDateFilter, endDateFilter]);

  return (
    <div style={styles.page}>
      <div style={styles.topActions}>
        <button
          onClick={() => setActiveTab("generate Invoice")}
          style={styles.addBtn}
        >
          + Add New Invoice
        </button>
      </div>

      <div style={styles.filterContainer}>
        <div style={styles.filterItem}>
          <label>Customer Name</label>
          <select
            value={customerFilter}
            onChange={(e) => setCustomerFilter(e.target.value)}
            style={styles.select}
          >
            <option value="ALL">All Customers</option>
            {customers.map((customer, index) => (
              <option key={index} value={customer.CustomerName}>
                {customer.CustomerName}
              </option>
            ))}
          </select>
        </div>

        <div style={styles.filterItem}>
          <label>Start Date</label>
          <input
            type="date"
            value={startDateFilter}
            onChange={(e) => setStartDateFilter(e.target.value)}
            style={styles.inputDate}
          />
        </div>

        <div style={styles.filterItem}>
          <label>End Date</label>
          <input
            type="date"
            value={endDateFilter}
            onChange={(e) => setEndDateFilter(e.target.value)}
            style={styles.inputDate}
          />
        </div>

        <button onClick={handleReset} style={styles.resetBtn}>
          Reset
        </button>
      </div>

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead style={styles.headRow}>
            <tr>
              <th>Customer Name</th>
              <th>Start Date</th>
              <th>Service Period</th>
              <th>Invoice Identifier</th>
              <th>Total Amount</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <tr key={invoice.InvoiceId}>
                <td>{invoice.CustomerName}</td>
                <td>{invoice.StartDate}</td>
                <td>{invoice.ServicePeriod}</td>
                <td>{invoice.InvoiceIdentifier}</td>
                <td>{Number(invoice.TotalAmount).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  page: {
    flex: 1,
    width: "100%",
    padding: "20px 10px 0 0",
    background: "#f4f6f8",
  },
  topActions: {
    display: "flex",
    justifyContent: "flex-end",
    marginBottom: 15,
  },
  addBtn: {
    background: "#ff7a00",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: 6,
    cursor: "pointer",
  },
  filterContainer: {
    display: "flex",
    gap: 20,
    alignItems: "flex-end",
    marginBottom: 20,
    background: "white",
    padding: 15,
    borderRadius: 8,
  },
  filterItem: {
    display: "flex",
    flexDirection: "column",
    gap: 5,
  },
  select: {
    padding: 6,
    borderRadius: 6,
    border: "1px solid #ccc",
    minWidth: 200,
  },
  inputDate: {
    padding: 6,
    borderRadius: 6,
    border: "1px solid #ccc",
  },
  resetBtn: {
    background: "#6c757d",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: 6,
    cursor: "pointer",
    height: 36,
  },
  tableWrapper: {
    background: "white",
    borderRadius: 10,
    padding: 10,
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  headRow: {
    background: "linear-gradient(to right, #6f42c1, #4e81df)",
    color: "white",
    textAlign: "left",
  },
};