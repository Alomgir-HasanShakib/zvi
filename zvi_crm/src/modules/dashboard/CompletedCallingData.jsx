import { ExportButtons } from "@/components/ExportButtons";
import React, { useEffect, useState } from "react";
import { handleApiError, callService } from "@/axios/axios";
import LocalStorageService from "@/utils/localStorage";
import SpeedDialActions from "@/components/SpeedDial";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import dayjs from "dayjs";

/* -------------------------------
   SIMPLE TABLE (unchanged)
-------------------------------- */
const DataTable = ({ columns, data }) => {
  return (
    <div className="w-full overflow-x-auto bg-white">
      <table className="min-w-full border border-gray-200 text-sm">
        <thead>
          <tr className="bg-gray-600 text-white">
            {columns.map((c, i) => (
              <th key={i} className="py-3 px-4 border">
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length ? (
            data.map((row, rIdx) => (
              <tr key={rIdx} className="hover:bg-gray-100">
                {columns.map((c, cIdx) => (
                  <td key={cIdx} className="py-3 px-4 border">
                    {c.accessor === "index"
                      ? rIdx + 1
                      : row[c.accessor]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={columns.length}
                className="text-center py-6 text-gray-500"
              >
                No Record Found !!
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

/* ===============================
   COMPLETED CALL REPORT PAGE
================================ */
const CompletedCallingData = () => {
  const userData = LocalStorageService.getUser();
  const [rows, setRows] = useState([]);
  const [reportDates, setReportDates] = useState({});

  const columns = [
    { header: "SR", accessor: "index" },
    { header: "Batch Slot", accessor: "batchSlot" },
    { header: "BL Number", accessor: "blNumber" },
    { header: "Customer Name", accessor: "customerName" },
    { header: "Completed By", accessor: "agentName" },
    { header: "Completed At", accessor: "completedAt" },
    { header: "Status", accessor: "status" },
  ];

  useEffect(() => {
    if (userData) fetchReport();
  }, []);

  /* --------------------------------
     Fetch Completed Report
  --------------------------------- */
  const fetchReport = async () => {
    try {
      const res = await callService.getCompletedReport(reportDates);
      if (res?.success) {
        const formatted = res.data.map((r) => ({
          ...r,
          completedAt: dayjs(r.completedAt).format(
            "YYYY-MM-DD HH:mm"
          ),
          status: r.status.toUpperCase(),
        }));
        setRows(formatted);
      }
    } catch (err) {
      handleApiError(err);
    }
  };

  /* --------------------------------
     Date Filter
  --------------------------------- */
  const handleDateChange = (key, val) => {
    setReportDates((p) => ({ ...p, [key]: val }));
  };

  /* --------------------------------
     CSV EXPORT (REAL DATA)
  --------------------------------- */
  const handleDownload = () => {
    if (!rows.length) return;

    const csvHeaders = [
      "Batch Slot",
      "BL Number",
      "Customer Name",
      "Completed By",
      "Completed At",
      "Status",
    ];

    const csvRows = rows.map((r) => [
      r.batchSlot,
      r.blNumber,
      r.customerName,
      r.agentName,
      r.completedAt,
      r.status,
    ]);

    const csvContent = [
      csvHeaders.join(","),
      ...csvRows.map((r) => r.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `completed_calls_${Date.now()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="p-4 sm:p-6 md:p-8 bg-gray-100 min-h-screen">
        {/* Header */}
        <div className="mb-6 flex justify-between items-center">
          <h4 className="text-xl font-bold text-gray-800">
            Completed Calling Report
          </h4>
          <ExportButtons
            className="cursor-pointer"
            onClick={handleDownload}
          />
        </div>

        {/* Filters + Table */}
        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="flex flex-wrap gap-3 justify-end mb-4">
            <span>
              <Label>From Date</Label>
              <Input
                type="date"
                onChange={(e) =>
                  handleDateChange("starts", e.target.value)
                }
              />
            </span>
            <span>
              <Label>To Date</Label>
              <Input
                type="date"
                onChange={(e) =>
                  handleDateChange("ends", e.target.value)
                }
              />
            </span>
            <Button
              className="bg-green-600 mt-auto"
              onClick={fetchReport}
            >
              Search
            </Button>
          </div>

          <DataTable columns={columns} data={rows} />
        </div>
      </div>

      <SpeedDialActions />
    </>
  );
};

export default CompletedCallingData;
