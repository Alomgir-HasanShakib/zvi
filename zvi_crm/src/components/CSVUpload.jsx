import { useRef } from "react";
import * as XLSX from "xlsx";
import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";

const CSVUpload = ({ onUpload }) => {
  const fileInputRef = useRef(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const fileName = file.name.toLowerCase();
    const isCSV = fileName.endsWith(".csv");
    const isExcel = fileName.endsWith(".xlsx") || fileName.endsWith(".xls");

    if (isCSV || isExcel) {
      const reader = new FileReader();

      reader.onload = (e) => {
        let data = [];

        if (isCSV) {
          const csvText = e.target.result;
          const lines = csvText.split("\n").filter(line => line.trim());
          const headers = lines[0].split(",").map(h => h.trim().replace(/"/g, ""));
          data = lines.slice(1).map(line => {
            const values = line.split(",").map(v => v.trim().replace(/"/g, ""));
            return headers.reduce((obj, header, i) => {
              obj[header] = values[i] || "";
              return obj;
            }, {});
          });
        } else if (isExcel) {
          const workbook = XLSX.read(e.target.result, { type: "binary" });
          const sheetName = workbook.SheetNames[0];
          const sheet = workbook.Sheets[sheetName];
          data = XLSX.utils.sheet_to_json(sheet);
        }

        if (onUpload) onUpload(data);
        event.target.value = "";
      };

      if (isExcel) {
        reader.readAsBinaryString(file);
      } else {
        reader.readAsText(file);
      }
    } else {
      alert("Please upload a valid CSV or Excel file (.csv, .xlsx, .xls)");
    }
  };

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv, .xlsx, .xls"
        onChange={handleFileChange}
        className="hidden"
      />
      <Button
        variant="outline"
        onClick={handleUploadClick}
        className="flex items-center gap-2"
      >
        <Upload className="h-4 w-4" />
        Upload File
      </Button>
    </>
  );
};

export default CSVUpload;
