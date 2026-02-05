import Papa from "papaparse";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { api, handleApiError } from "@/axios/axios";
import { useMemo, useState } from "react";
import DataTable from "@/modules/dashboard/sections/DataTable";

export default function FieldCsvUpload() {
  const [csvData, setCsvData] = useState([]);
  const [fileName, setFileName] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  const handleCsv = (file) => {
    if (!file) return;

    if (!file.name.endsWith(".csv")) {
      toast.error("Only CSV files are allowed");
      return;
    }

    setFileName(file.name);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (res) => {
        if (!res.data.length) {
          toast.error("CSV file is empty");
          return;
        }
        setCsvData(res.data);
        toast.success("Field CSV loaded successfully");
      },
      error: () => toast.error("Failed to parse CSV"),
    });
  };

  const save = async () => {
    try {
      setIsUploading(true);
      await api.post("/fields/field/upload", {
        rows: csvData,
        batchCode: `FIELD_${Date.now()}`,
      });
      toast.success("Field CSV uploaded successfully");
      setCsvData([]);
      setFileName("");
    } catch (e) {
      handleApiError(e);
    } finally {
      setIsUploading(false);
    }
  };

  const columns = useMemo(() => {
    if (!csvData.length) return [];
    return Object.keys(csvData[0]).map((k) => ({
      accessorKey: k,
      header: k.replace(/_/g, " ").toUpperCase(),
    }));
  }, [csvData]);

  return (
    <Card className="border border-gray-200 shadow-sm">
      <CardContent className="p-6 space-y-5">
        {/* Header */}
        <div className="space-y-1">
          <h2 className="text-xl font-semibold">Field Agent CSV Upload</h2>
          <p className="text-sm text-gray-500">
            Upload field assignment data for field agents. Preview before
            saving.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <Input
              type="file"
              accept=".csv"
              hidden
              onChange={(e) => handleCsv(e.target.files[0])}
            />

            {fileName && (
              <span className="text-sm text-gray-600 truncate max-w-xs">
                {fileName}
              </span>
            )}
          </label>

          <Button
            disabled={!csvData.length || isUploading}
            onClick={save}
            className="bg-green-600 text-white hover:bg-green-700"
          >
            {isUploading ? "Saving..." : "Save Data"}
          </Button>

          {csvData.length > 0 && (
            <span className="text-sm text-green-600">
              {csvData.length} rows loaded
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
