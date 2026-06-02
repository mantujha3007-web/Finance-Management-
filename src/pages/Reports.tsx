import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { Download, FileSpreadsheet } from 'lucide-react';
import * as XLSX from 'xlsx';

const Reports: React.FC = () => {
  const { transactions } = useFinance();

  const handleExport = () => {
    // Mock export to CSV
    const csvContent = "data:text/csv;charset=utf-8," 
      + transactions.map(t => `${t.id},${t.date},${t.type},${t.category},${t.recipientName},${t.amount}`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "transactions_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportExcel = () => {
    // Convert transactions to Excel format
    const worksheetData = transactions.map(t => ({
      ID: t.id,
      Date: new Date(t.date).toLocaleDateString(),
      Type: t.type,
      Category: t.category,
      Recipient: t.recipientName,
      Amount: t.amount,
      Status: t.status
    }));

    const worksheet = XLSX.utils.json_to_sheet(worksheetData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Transactions");
    
    // Generate and download Excel file
    XLSX.writeFile(workbook, "transactions_report.xlsx");
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '24px', marginBottom: '0.5rem' }}>Reports & Export</h1>
          <p style={{ margin: 0, color: 'var(--dark-gray)' }}>Generate and download your financial reports.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-secondary" onClick={handleExport}>
            <Download size={18} style={{ marginRight: '8px' }}/> Export CSV
          </button>
          <button className="btn btn-primary" onClick={handleExportExcel}>
            <FileSpreadsheet size={18} style={{ marginRight: '8px' }}/> Export Excel
          </button>
        </div>
      </div>

      <div className="card">
         <h3>Summary Report</h3>
         <p>You have a total of <strong>{transactions.length}</strong> logged transactions in your history.</p>
         <br/>
         <p style={{ color: 'var(--dark-gray)' }}>Generate custom parameterized PDF/CSV reports through the Export command above.</p>
      </div>
    </div>
  );
};

export default Reports;
