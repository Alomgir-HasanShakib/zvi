import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { callService, handleApiError } from "@/axios/axios";
import dayjs from "dayjs";
import { Helmet } from "react-helmet-async";

function TVC() {
  const [calls, setCalls] = useState([]);

  useEffect(() => {
    const getCalls = async () => {
      try {
        const res = await callService.getNextCall();
        if (res?.success) {
          setCalls(res.data || []);
        }
      } catch (err) {
        handleApiError(err);
      }
    };

    getCalls();
    const interval = setInterval(getCalls, 300000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Helmet>
        <title>Stelleronix | Calling Dashboard</title>
      </Helmet>

      <div className="p-4 md:p-6">
        <h2 className="text-2xl font-bold mb-4">Assigned Calling Data</h2>

        {/* Empty state */}
        {calls.length === 0 && (
          <div className="text-center text-gray-500 py-10">
            No calling data assigned right now.
          </div>
        )}

        {/* Responsive table */}
        {calls.length > 0 && (
          <div className="overflow-x-auto rounded-lg border bg-white">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="px-4 py-3 text-left">BL Number</th>
                  <th className="px-4 py-3 text-left">Customer</th>
                  <th className="px-4 py-3 text-left">Mobile</th>
                  <th className="px-4 py-3 text-left">City</th>
                  <th className="px-4 py-3 text-left">Campaign</th>
                  <th className="px-4 py-3 text-left">Status</th>
                  <th className="px-4 py-3 text-left">Assigned At</th>
                  <th className="px-4 py-3 text-left">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {calls.map((item) => (
                  <tr key={item.call_data_id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">
                      {item.row_data?.["BL Number"] || "-"}
                    </td>

                    <td className="px-4 py-3">
                      {item.row_data?.["Customer Name"] || "-"}
                    </td>

                    <td className="px-4 py-3">
                      {item.row_data?.["Mobile"] || "-"}
                    </td>

                    <td className="px-4 py-3">
                      {item.row_data?.["CITY"] || "-"}
                    </td>

                    <td className="px-4 py-3">
                      {item.row_data?.["Campaigns"] || "-"}
                    </td>

                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold
                          ${
                            item.status === "pending"
                              ? "bg-yellow-100 text-yellow-700"
                              : item.status === "inprogress"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-green-100 text-green-700"
                          }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="px-4 py-3 text-gray-600">
                      {dayjs(item.assigned_at).format("DD MMM YYYY, HH:mm")}
                    </td>

                    <td className="px-4 py-3">
                      <Link
                        to={`/data-process-calling/${item.call_data_id}`}
                      >
                        <Button
                          size="sm"
                          className="bg-pink-500 hover:bg-pink-600"
                        >
                          Process
                        </Button>
                      </Link>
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
}

export default TVC;
