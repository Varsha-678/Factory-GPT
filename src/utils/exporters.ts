import confetti from 'canvas-confetti';

// Export raw JSON array to a CSV file download
export function exportToCSV(data: any[], filename: string) {
  if (data.length === 0) return;

  const headers = Object.keys(data[0]);
  const csvRows = [];
  
  // Headers row
  csvRows.push(headers.join(','));

  // Data rows
  for (const row of data) {
    const values = headers.map(header => {
      const val = row[header];
      // escape commas and quotes
      const escaped = ('' + val).replace(/"/g, '\\"');
      return `"${escaped}"`;
    });
    csvRows.push(values.join(','));
  }

  const csvContent = csvRows.join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  // Fire visual feedback confetti!
  triggerConfetti();
}

// Export data as Excel-friendly tab-separated XLS sheet
export function exportToExcel(data: any[], filename: string) {
  if (data.length === 0) return;

  const headers = Object.keys(data[0]);
  let xmlContent = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">';
  xmlContent += '<head><meta charset="utf-8"><!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>Factory Data</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]--></head>';
  xmlContent += '<body><table border="1px">';
  
  // Headers
  xmlContent += '<tr>';
  headers.forEach(h => {
    xmlContent += `<th style="background-color: #2e4167; color: #ffffff; font-weight: bold;">${h.toUpperCase()}</th>`;
  });
  xmlContent += '</tr>';

  // Rows
  data.forEach(row => {
    xmlContent += '<tr>';
    headers.forEach(h => {
      xmlContent += `<td>${row[h] !== undefined ? row[h] : ''}</td>`;
    });
    xmlContent += '</tr>';
  });

  xmlContent += '</table></body></html>';

  const blob = new Blob([xmlContent], { type: 'application/vnd.ms-excel' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.xls`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  triggerConfetti();
}

// Generate and open a print-friendly industrial PDF report
export function exportToPDF(reportTitle: string, data: any[], metadata: Record<string, string>) {
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('Pop-up blocked. Please allow popups to export PDF reports.');
    return;
  }

  const now = new Date().toLocaleString();
  const headers = data.length > 0 ? Object.keys(data[0]) : [];

  let html = `
    <html>
      <head>
        <title>${reportTitle}</title>
        <style>
          body { font-family: 'Inter', system-ui, sans-serif; color: #1e293b; padding: 40px; margin: 0; }
          .header { border-bottom: 2px solid #3b82f6; padding-bottom: 20px; margin-bottom: 30px; display: flex; justify-content: space-between; align-items: center; }
          .logo { font-size: 24px; font-weight: 800; color: #1e3a8a; }
          .logo span { color: #3b82f6; }
          .title { font-size: 28px; font-weight: 700; color: #0f172a; margin-top: 10px; }
          .meta-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin-bottom: 30px; background: #f8fafc; padding: 20px; border-radius: 8px; border: 1px solid #e2e8f0; }
          .meta-item { font-size: 14px; }
          .meta-label { font-weight: 600; color: #64748b; }
          .table-container { width: 100%; border-collapse: collapse; margin-top: 20px; }
          th { background: #1e3a8a; color: white; text-align: left; padding: 12px; font-size: 13px; font-weight: 600; }
          td { padding: 10px 12px; border-bottom: 1px solid #e2e8f0; font-size: 13px; }
          tr:nth-child(even) { background: #f8fafc; }
          .footer { margin-top: 50px; font-size: 12px; color: #94a3b8; text-align: center; border-top: 1px solid #e2e8f0; padding-top: 20px; }
          .badge { display: inline-block; padding: 3px 8px; border-radius: 4px; font-size: 11px; font-weight: 600; }
          .badge-high { background: #fee2e2; color: #991b1b; }
          .badge-medium { background: #fef3c7; color: #92400e; }
          .badge-low { background: #dcfce7; color: #166534; }
          @media print {
            body { padding: 0; }
            .no-print { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <div class="logo">FactoryGPT <span>Edge</span></div>
            <div class="title">${reportTitle}</div>
          </div>
          <div style="text-align: right; font-size: 14px; color: #64748b;">
            <div>Generation Date:</div>
            <div style="font-weight: 600; color: #0f172a;">${now}</div>
          </div>
        </div>

        <div class="meta-grid">
          ${Object.entries(metadata).map(([key, val]) => `
            <div class="meta-item">
              <span class="meta-label">${key}:</span> 
              <span style="font-weight: 500; color: #0f172a;">${val}</span>
            </div>
          `).join('')}
        </div>

        <h3>Detailed Records</h3>
        <table class="table-container">
          <thead>
            <tr>
              ${headers.map(h => `<th>${h.replace(/([A-Z])/g, ' $1').toUpperCase()}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${data.map(row => `
              <tr>
                ${headers.map(h => {
                  const val = row[h];
                  if (h === 'priority' || h === 'severity' || h === 'status' || h === 'maintenancePriority') {
                    const lVal = ('' + val).toLowerCase();
                    const badgeClass = lVal.includes('high') || lVal.includes('critical') || lVal.includes('urgent') 
                      ? 'badge-high' 
                      : (lVal.includes('medium') || lVal.includes('warning') || lVal.includes('pending') ? 'badge-medium' : 'badge-low');
                    return `<td><span class="badge ${badgeClass}">${val}</span></td>`;
                  }
                  return `<td>${val !== undefined ? val : 'N/A'}</td>`;
                }).join('')}
              </tr>
            `).join('')}
          </tbody>
        </table>

        <div class="footer">
          FactoryGPT Edge Autonomous AI Factory Engineer Proof of Concept - Tata Technologies Innovation Competition entry.
          <br>This is a digitally generated document. No signature required.
        </div>

        <script>
          // Automatically trigger print dialog on window load
          window.onload = function() {
            setTimeout(function() {
              window.print();
            }, 500);
          }
        </script>
      </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
  
  triggerConfetti();
}

function triggerConfetti() {
  confetti({
    particleCount: 80,
    spread: 60,
    origin: { y: 0.8 },
    colors: ['#3b82f6', '#1e3a8a', '#10b981', '#6366f1']
  });
}
