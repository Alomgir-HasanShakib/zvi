import * as XLSX from 'xlsx';

export const exportToExcel = (
    data,
    filename
) => {
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(data);
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
    XLSX.writeFile(workbook, `${filename}.xlsx`);
};

export const exportToCsv = (
    data,
    filename
) => {
    const headers = Object.keys(data[0]);

    const csvRows = [
        headers.join(','), 
        ...data.map(row =>
            headers.map(header => {
                const cell = row[header]?.toString() ?? '';
                return cell.includes(',') || cell.includes('"')
                    ? `"${cell.replace(/"/g, '""')}"`
                    : cell;
            }).join(',')
        )
    ];

    // Create blob and download
    const csvContent = csvRows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};