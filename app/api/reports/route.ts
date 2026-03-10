import { NextResponse } from "next/server";
import { getPool } from "@/config/db";
// using mysql2 pool, not mssql
 
export async function GET() {
  try {
    const pool = await getPool();
 
    // Get invoice data for monthly/quarterly/yearly reports
    const [invoiceRows]: any[] = await pool.query(`
      SELECT
        ih.InvoiceId,
        ih.InvoiceDate,
        ib.TotalAmount,
        ib.ResourceName,
        ib.TotalHoursOrDays,
        ib.Rate
      FROM InvoiceHeader ih
      LEFT JOIN InvoiceBody ib ON ih.InvoiceId = ib.InvoiceId
      WHERE ih.InvoiceDate IS NOT NULL
      ORDER BY ih.InvoiceDate DESC
    `);
 
    const invoices = invoiceRows;
 
    // Get project-wise revenue from InvoiceBody
    const [projectRows]: any[] = await pool.query(`
      SELECT
        p.ProjectId,
        p.ProjectName,
        SUM(IFNULL(ib.TotalAmount, 0)) as Revenue,
        COUNT(DISTINCT ih.InvoiceId) as InvoiceCount
      FROM Projects p
      LEFT JOIN InvoiceHeader ih ON p.ProjectId = ih.InvoiceId
      LEFT JOIN InvoiceBody ib ON ih.InvoiceId = ib.InvoiceId
      GROUP BY p.ProjectId, p.ProjectName
      ORDER BY Revenue DESC
    `);
 
    const projectRevenue = projectRows;
 
    // Get employee-wise billing
    const [employeeRows]: any[] = await pool.query(`
      SELECT
        ib.ResourceName,
        SUM(IFNULL(ib.TotalHoursOrDays, 0)) as TotalHours,
        SUM(IFNULL(ib.Rate, 0)) as HourlyRate,
        SUM(IFNULL(ib.TotalAmount, 0)) as TotalAmount
      FROM InvoiceBody ib
      WHERE ib.ResourceName IS NOT NULL
      GROUP BY ib.ResourceName
      ORDER BY TotalAmount DESC
    `);
 
    const employeeBilling = employeeRows;
 
    // Process monthly/quarterly/yearly data from invoices
    const monthlyData: { [key: string]: number } = {};
    const quarterlyData: { [key: string]: number } = {};
    const yearlyData: { [key: string]: number } = {};
 
    invoices.forEach((inv: any) => {
      if (inv.TotalAmount && inv.InvoiceDate) {
        const date = new Date(inv.InvoiceDate);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
       
        const monthKey = `${year}-${month}`;
        const monthLabel = date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
       
        monthlyData[monthLabel] = (monthlyData[monthLabel] || 0) + inv.TotalAmount;
 
        // Quarterly
        const quarter = Math.floor(date.getMonth() / 3) + 1;
        const quarterKey = `Q${quarter}-${year}`;
        quarterlyData[quarterKey] = (quarterlyData[quarterKey] || 0) + inv.TotalAmount;
 
        // Yearly
        yearlyData[year] = (yearlyData[year] || 0) + inv.TotalAmount;
      }
    });
 
    return NextResponse.json({
      invoiceHistory: Object.entries(monthlyData).map(([month, amount]) => ({
        month,
        amount,
      })),
      quarterly: Object.entries(quarterlyData).map(([quarter, amount]) => ({
        quarter,
        amount,
      })),
      yearly: Object.entries(yearlyData).map(([year, amount]) => ({
        year,
        amount,
      })),
      projectRevenue: projectRevenue.map((p: any) => ({
        project: p.ProjectName || "Unknown",
        revenue: p.Revenue || 0,
      })),
      employeeBilling: employeeBilling.map((e: any) => ({
        emp: e.ResourceName || "Unknown",
        hours: e.TotalHours || 0,
        rate: e.HourlyRate || 0,
        amount: e.TotalAmount || 0,
      })),
    });
  } catch (error) {
    console.error("Reports error:", error);
    return NextResponse.json(
      { error: "Failed to fetch reports" },
      { status: 500 }
    );
  }
}
 
 