"use client";
import React from "react";
import {
    FileText,
    Calendar,
    User,
    Folder,
    ArrowLeft,
    File,
} from "lucide-react";
import { TabKey } from "../../page";

type AddClientPageProps = {
  setActiveTab: (tab: TabKey) => void;
}


export default function GenerateInvoice({ setActiveTab }: AddClientPageProps) {
    return (
        <div style={styles.page}>
            {/* HEADER */}
            <div style={styles.header}>
                
            <button 
            onClick={() => setActiveTab("Invoice")}
            style={styles.backBtn}>
                <ArrowLeft size={14} />
                Back to Invoices
            </button>
                
            </div>


            {/* FILTER BAR */}
            <div style={styles.filterBar}>
                <div style={styles.grid}>
                    {/* Client */}
                    <div>
                        <label style={styles.label}>
                            <User size={14} /> Client *
                        </label>
                        <select style={styles.select}>
                            <option>-- Select Client --</option>
                        </select>
                    </div>

                    {/* Project */}
                    <div>
                        <label style={styles.label}>
                            <Folder size={14} /> Project *
                        </label>
                        <select style={styles.select}>
                            <option>-- Select Project --</option>
                        </select>
                    </div>

                    {/* Start Date */}
                    <div>
                        <label style={styles.label}>
                            <Calendar size={14} /> Start Date *
                        </label>
                        <input type="date" style={styles.input} />
                    </div>

                    {/* End Date */}
                    <div>
                        <label style={styles.label}>
                            <Calendar size={14} /> End Date *
                        </label>
                        <input type="date" style={styles.input} />
                    </div>

                    {/* Generate Button */}
                    <div style={styles.generateWrapper}>
                        <button style={styles.generateBtn}>
                            <File size={14} />
                            Generate
                        </button>
                    </div>
                </div>
            </div>

            {/* INVOICE PREVIEW */}
            <div style={styles.previewBox}>
                <div style={styles.previewHeader}>Invoice Preview</div>

                <div style={styles.previewContent}>
                    <File size={60} color="#b5b5b5" />
                    <p style={{ marginTop: 10, fontSize: 13, color: "#888" }}>
                        Select filters and click "Generate" to preview the invoice
                    </p>
                </div>
            </div>
        </div>
    );
}

/* ============================= */
/* STYLES */
/* ============================= */

const styles: any = {
    page: {
        background: "#f5f6f8",
        minHeight: "100vh",
        padding: 20,
    },

    /* HEADER */
    header: {
        // background: "linear-gradient(90deg, #5b7cfa, #7a4bc9)",
        paddingLeft: 0,
        borderRadius: 8,
        color: "#fff",
        marginBottom: 20,
    },

    headerTitleRow: {
        display: "flex",
        alignItems: "center",
        gap: 8,
    },

    headerTitle: {
        margin: 0,
        fontSize: 18,
        fontWeight: 600,
    },

    headerSub: {
        margin: "5px 0 10px",
        fontSize: 13,
        opacity: 0.9,
    },

    backBtn: {
        background: "#ffffff",
        color: "#000000",
        backgroundColor: "orange",
        border: "none",
        padding: "6px 12px",
        paddingBottom: "6px",
        borderRadius: 6,
        fontSize: 12,
        display: "flex",
        alignItems: "center",
        gap: 6,
        cursor: "pointer",
    },

    /* FILTER BAR */
    filterBar: {
        background: "linear-gradient(90deg, #5b7cfa, #7a4bc9)",
        padding: 20,
        paddingTop: 15,
        borderRadius: 8,
        marginBottom: 20,
    },

    // grid: {
    //     display: "grid",
    //     gridTemplateColumns: "repeat(5, 1fr)",
    //     gap: 15,
    //     alignItems: "end",
    // },
    grid: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between", /* Pushes elements apart */
    alignItems: "flex-end",
    gap: "20px", 
},

    label: {
        display: "flex",
        alignItems: "center",
        gap: 6,
        fontSize: 12,
        color: "#fff",
        marginBottom: 5,
    },

    select: {
        width: "100%",
        padding: "8px",
        borderRadius: 6,
        border: "none",
        fontSize: 13,
    },

    input: {
        width: "100%",
        padding: "8px",
        borderRadius: 6,
        border: "none",
        fontSize: 13,
    },

    generateWrapper: {
        display: "flex",
        alignItems: "end",
    },

    generateBtn: {
        width: "100%",
        background: "#ffffff",
        color: "#4f46e5",
        border: "none",
        padding: "8px",
        borderRadius: 6,
        fontSize: 13,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 6,
        cursor: "pointer",
    },

    /* PREVIEW */
    previewBox: {
        background: "#ffffff",
        borderRadius: 8,
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
        minHeight: 400,
    },

    previewHeader: {
        padding: 10,
        borderBottom: "1px solid #eee",
        fontSize: 13,
        fontWeight: 500,
    },

    previewContent: {
        height: 350,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
    },
};
