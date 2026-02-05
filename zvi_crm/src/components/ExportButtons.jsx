import React from 'react';
import { FileDown } from 'lucide-react';
import { exportToCsv, exportToExcel } from '@/utils/exportUtils';


export function ExportButtons({ data, onClick }) {
  const handleExcelExport = () => exportToExcel(data, 'users-data');
  const handleCsvExport = () => exportToCsv(data, 'users-data');

  return (
    <div className="flex gap-3">
      <button
        onClick={onClick}
        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
      >
        <FileDown size={20} />
        Export CSV
      </button>
    </div>
  );
}