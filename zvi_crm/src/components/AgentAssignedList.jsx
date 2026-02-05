import { useEffect, useMemo, useState } from "react";
import DataTable from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import toast from "react-hot-toast";
import { api, handleApiError } from "@/axios/axios";
import AcceptRejectModal from "./AcceptRejectModal";

const AgentAssignedList = () => {
  const [data, setData] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);

  const loadAssignedData = async () => {
    try {
      const res = await api.get("/fields/field/agent");
      setData(res.data.data || []);
    } catch (err) {
      handleApiError(err);
    }
  };

  useEffect(() => {
    loadAssignedData();
  }, []);

  const columns = useMemo(
    () => [
      { header: "BL Number", accessorKey: "bl_number" },
      { header: "Customer", accessorKey: "customer_name" },
      { header: "Phone", accessorKey: "phone_no" },
      { header: "Location", accessorKey: "location" },
      {
        header: "Status",
        accessorKey: "status",
        cell: ({ row }) => (
          <span className="capitalize font-medium">
            {row.original.status}
          </span>
        ),
      },
      {
        header: "Action",
        cell: ({ row }) => (
          <Button
            size="sm"
            onClick={() => setSelectedRow(row.original)}
            className="bg-blue-600 text-white"
          >
            Review
          </Button>
        ),
      },
    ],
    []
  );

  return (
    <div className="p-6">
      <Card>
        <CardContent className="p-6">
          <h2 className="text-2xl font-bold mb-4">
            Assigned Field Data
          </h2>

          <DataTable columns={columns} data={data} />
        </CardContent>
      </Card>

      {selectedRow && (
        <AcceptRejectModal
          row={selectedRow}
          onClose={() => setSelectedRow(null)}
          onSuccess={loadAssignedData}
        />
      )}
    </div>
  );
};

export default AgentAssignedList;
