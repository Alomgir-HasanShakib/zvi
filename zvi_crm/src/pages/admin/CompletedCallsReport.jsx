import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { callService, handleApiError } from "@/axios/axios";
import dayjs from "dayjs";

const CompletedCallsReport = () => {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await callService.getCompletedReport();
        console.log(res);

        if (res?.status === 200) {
          setRows(res.data?.data || []);
        }
      } catch (e) {
        handleApiError(e);
      }
    };
    load();
  }, []);

  return (
    <>
      <Helmet>
        <title>Completed Calls Report</title>
      </Helmet>

      <div className="p-4 md:p-6">
        <h2 className="text-2xl font-bold mb-4">Completed Call Report</h2>

        {rows.length === 0 && (
          <div className="text-gray-500 text-center py-10">
            No completed calls found.
          </div>
        )}

        {rows.length > 0 && (
          <div className="overflow-x-auto bg-white border rounded-lg">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-3 text-left">Batch Slot</th>
                  <th className="px-4 py-3 text-left">BL Number</th>
                  <th className="px-4 py-3 text-left">Customer</th>
                  <th className="px-4 py-3 text-left">Completed By</th>
                  <th className="px-4 py-3 text-left">Completed At</th>
                  <th className="px-4 py-3 text-left">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {rows.map((r, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{r.batchSlot}</td>
                    <td className="px-4 py-3">{r.blNumber}</td>
                    <td className="px-4 py-3">{r.customerName}</td>
                    <td className="px-4 py-3">{r.agentName}</td>
                    <td className="px-4 py-3 text-gray-600">
                      {dayjs(r.completedAt).format("DD MMM YYYY, HH:mm")}
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs rounded bg-green-100 text-green-700 font-semibold">
                        COMPLETE
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
};

export default CompletedCallsReport;
