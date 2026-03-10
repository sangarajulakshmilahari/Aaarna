import { NextResponse } from "next/server";
import { getPool } from "@/config/db";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const customer = searchParams.get("customer");
    const startDate = searchParams.get("startDate");
    const endDate = searchParams.get("endDate");

    const pool = await getPool();

    // Get dropdown data
    const [customers] = await pool.execute(`
      SELECT CustomerName, 
             DATE_FORMAT(StartDate, '%Y-%m-%d') as StartDate,
             DATE_FORMAT(ServicePeriod, '%Y-%m-%d') as ServicePeriod
      FROM invoicefilter
    `);

    let query = `
      SELECT 
        ih.InvoiceId,
        COALESCE(ih.DisplayName, ih.CustomerName) AS CustomerName,
        DATE_FORMAT(ih.StartDate, '%Y-%m-%d') as StartDate,
        DATE_FORMAT(ih.ServicePeriod, '%Y-%m-%d') as ServicePeriod,
        ih.InvoiceIdentifier,
        ih.TotalAmount
      FROM invoiceheader ih
      WHERE 1=1
    `;

    const values: any[] = [];

    if (customer && customer !== "ALL") {
      query += ` AND ih.CustomerName = ?`;
      values.push(customer);
    }

    if (startDate && endDate) {
      query += ` AND ih.StartDate BETWEEN ? AND ?`;
      values.push(startDate, endDate);
    }

    const [invoices] = await pool.execute(query, values);

    return NextResponse.json({
      customers,
      invoices,
    });
  } catch (error) {
    console.error("Database Error:", error);
    return NextResponse.json(
      { message: "Failed to fetch invoices" },
      { status: 500 }
    );
  }
}