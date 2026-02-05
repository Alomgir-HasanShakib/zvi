import { ExportButtons } from "@/components/ExportButtons";
import React, { useEffect, useState } from "react";
import exportData from "../../json-data/Sample.json";
import { handleApiError, feedbackCallService } from "@/axios/axios";
import LocalStorageService from "@/utils/localStorage";
import SpeedDialActions from "@/components/SpeedDial";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const DataTable = ({ columns, data }) => {
  return (
    <div className="w-full overflow-x-auto  bg-white">
      {/* Table */}
      <table className="min-w-full border-collapse border border-gray-200 text-sm">
        {/* Table Header */}
        <thead>
          <tr className="bg-gray-600 text-white text-left">
            {columns.map((column, index) => (
              <th
                key={index}
                className="py-3 px-4 font-medium border border-gray-300"
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>

        {/* Table Body */}
        <tbody>
          {data.length > 0 ? (
            data.map((row, rowIndex) => (
              <tr key={rowIndex} className="hover:bg-gray-100">
                {columns.map((column, colIndex) => (
                  <td
                    key={colIndex}
                    className="py-3 px-4 border border-gray-300"
                  >
                    {row[column.accessor]}{" "}
                    {column.accessor === "index" && rowIndex + 1}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            // No Data UI
            <tr>
              <td
                colSpan={columns.length}
                className="text-center py-4 text-gray-500"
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

const CompletedFeedbackCallData = () => {
  const userData = LocalStorageService.getUser();
  const [outputsData, setOutputsData] = useState([]);
  const tableData = []; // Empty for no records
  const [reportDates, setReportDates] = useState({});
  const columns = [
    { header: "SR", accessor: "index" },
    { header: "Submission ID", accessor: "submission_id" },
    { header: "Batch Slot", accessor: "batch_slot" },
    { header: "Submission Time", accessor: "time_stamp" },
    // { header: "Campaigning ID", accessor: "campaigningId" },
    // { header: "Start Time", accessor: "audit_start_time" },
    // { header: "End Time", accessor: "modify_time" },
    // { header: "Total Duration", accessor: "completion_time" },
    { header: "Status", accessor: "feedback_call_status" },
  ];

  useEffect(() => {
    if (userData) {
      getFeedbackCallTable();
    }
  }, []);

  const getFeedbackCallTable = async () => {
    try {
      const response = await feedbackCallService.getAllOutputs(reportDates);
      if (response?.success) {
        // setSurveyData(response?.data);
        setOutputsData(response?.data);
      }
    } catch (error) {
      handleApiError(error);
    }
  };

  const handleDateChange = (forWhich, val) => {
    console.log("handleDateChange", forWhich, val);
    const tmp = { ...reportDates };
    if (forWhich === "starts") tmp.starts = val;
    if (forWhich === "ends") tmp.ends = val;
    setReportDates(tmp);
  };

  const handleDownload = async () => {
    try {
      const response = await feedbackCallService.downloadResponseOutputs(reportDates);
      if (response?.success) {
        const blob = new Blob([response.data], { type: "text/csv" });

        const url = window.URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", `feedback_call_data_${Date.now()}.csv`);

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        window.URL.revokeObjectURL(url);
      }
    } catch (error) {
      handleApiError(error);
    }
  };

  return (
    <>
      <div className="p-4 sm:p-6 md:p-8 bg-gray-100 min-h-screen">
        {/* Title */}
        <div className="mb-6 flex justify-between">
          <h4 className="text-xl font-bold text-gray-800">
            Feedback Call Completed Data
          </h4>
          <ExportButtons
            className="cursor-pointer"
            onClick={handleDownload}
            data={exportData["Sheet1"]}
          />
        </div>

        {/* Table Section */}
        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="flex justify-between items-center mb-2">
            <h5 className="text-xl font-semibold mb-4">Data List</h5>
            <div className="flex items-center justify-end">
              <span className="m-1">
                <Label>From Date</Label>
                <Input
                  type="date"
                  onChange={(e) => {
                    handleDateChange("starts", e.target.value);
                  }}
                ></Input>
              </span>
              <span className="m-1">
                <Label>To Date</Label>
                <Input
                  type="date"
                  onChange={(e) => {
                    handleDateChange("ends", e.target.value);
                  }}
                ></Input>
              </span>
              <span className="ml-1 mt-auto">
                <Button
                  className="bg-green-600 text-primary-foreground hover:bg-primary/90 m-2 mb-1"
                  onClick={getFeedbackCallTable}
                >
                  Search
                </Button>
              </span>
            </div>
          </div>
          <DataTable columns={columns} data={outputsData} />
        </div>
      </div>
      <SpeedDialActions />
    </>
  );
};

export default CompletedFeedbackCallData;
