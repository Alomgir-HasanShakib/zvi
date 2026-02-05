import React, { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

import DataTable from "@/components/DataTable";
import SpeedDialActions from "@/components/SpeedDial";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import { api, handleApiError } from "@/axios/axios";

/* =====================================================
   FIELD DATA DISTRIBUTION (ADMIN / SUPERADMIN)
===================================================== */
const FieldDistribution = () => {
  const [tableData, setTableData] = useState([]);
  const [agents, setAgents] = useState([]);
  const [selectedAgent, setSelectedAgent] = useState("");
  const [rowSelection, setRowSelection] = useState({});
  const [loading, setLoading] = useState(false);

  /* ---------------------------------------
     Load field data (uploaded CSV)
  ---------------------------------------- */
  const loadFieldData = async () => {
    try {
      const res = await api.get("/fields/admin/all");
      setTableData(res.data.data || []);
    } catch (err) {
      handleApiError(err);
    }
  };

  /* ---------------------------------------
     Load field agents (MongoDB users)
  ---------------------------------------- */
  const loadAgents = async () => {
    try {
      const res = await api.get("/users/agents/field");
      setAgents(res.data.data || []);
    } catch (err) {
      handleApiError(err);
    }
  };

  useEffect(() => {
    loadFieldData();
    loadAgents();
  }, []);

  /* ---------------------------------------
     Table Columns (Data-driven)
  ---------------------------------------- */
  const columns = useMemo(
    () => [
      {
        header: "BL Number",
        accessorKey: "bl_number",
      },
      {
        header: "Customer Name",
        accessorKey: "customer_name",
      },
      {
        header: "Phone",
        accessorKey: "phone_no",
      },
      {
        header: "Location",
        accessorKey: "location",
      },
      {
        header: "TL Name",
        accessorKey: "tl_name",
      },

      /* ================= STATUS ================= */
      {
        header: "Status",
        accessorKey: "status",
        cell: ({ row }) => {
          const status = row.original.status;

          if (status === "pending") {
            return (
              <span className="px-2 py-1 rounded text-xs font-semibold bg-yellow-100 text-yellow-800">
                Unassigned
              </span>
            );
          } else if (status === "complete") {
            return (
              <span className="px-2 py-1 rounded text-xs font-semibold bg-green-100 text-green-800">
                {status}
              </span>
            );
          } else if (status === "inprogress") {
            return (
              <span className="px-2 py-1 rounded text-xs font-semibold bg-purple-300 text-slate-900">
                {status}
              </span>
            );
          } else if (status === "assigned") {
            return (
              <span className="px-2 py-1 rounded text-xs font-semibold bg-slate-200">
                {status}
              </span>
            );
          }
        },
      },

      /* ================= ASSIGNED TO ================= */
      {
        header: "Assigned To",
        accessorKey: "assigned_to",
        cell: ({ row }) => {
          const { status, assigned_to } = row.original;

          if (status === "pending" || !assigned_to) {
            return <span className="italic text-gray-400">Unassigned</span>;
          }

          return (
            <span className="font-medium text-gray-800">{assigned_to}</span>
          );
        },
      },
    ],
    [],
  );

  /* ---------------------------------------
     Assign Selected Pending Data
  ---------------------------------------- */
  const handleAssign = async () => {
    const selectedIds = Object.keys(rowSelection)
      .filter((key) => rowSelection[key])
      .map((index) => tableData[index])
      .filter((row) => row && row.status === "pending") // ✅ only pending
      .map((row) => row.id);

    if (!selectedIds.length) {
      toast.error("Only unassigned data can be assigned");
      return;
    }

    if (!selectedAgent) {
      toast.error("Please select a field agent");
      return;
    }

    setLoading(true);
    try {
      await api.post("/fields/field/assign", {
        fieldDataIds: selectedIds,
        agentId: selectedAgent,
      });

      toast.success("Field data assigned successfully");
      setRowSelection({});
      setSelectedAgent("");
      loadFieldData();
    } catch (err) {
      handleApiError(err);
    } finally {
      setLoading(false);
    }
  };
  console.log(tableData);

  return (
    <>
      <div className="p-6 grid grid-cols-1 gap-6">
        <Card>
          <CardContent className="p-6">
            {/* ---------- HEADER ---------- */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-4">
              <h2 className="text-2xl font-bold">Field Data Distribution</h2>

              <div className="flex gap-3 items-center">
                <Select value={selectedAgent} onValueChange={setSelectedAgent}>
                  <SelectTrigger className="w-56">
                    <SelectValue placeholder="Select Field Agent" />
                  </SelectTrigger>
                  <SelectContent>
                    {agents.map((agent) => (
                      <SelectItem key={agent._id} value={agent._id}>
                        {agent.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Button
                  onClick={handleAssign}
                  disabled={loading}
                  className="bg-green-600 text-white hover:bg-green-700"
                >
                  {loading ? "Assigning..." : "Assign Selected"}
                </Button>
              </div>
            </div>

            {/* ---------- TABLE ---------- */}
            <DataTable
              columns={columns}
              data={tableData}
              rowSelection={rowSelection}
              onRowSelectionChange={setRowSelection}
            />
          </CardContent>
        </Card>
      </div>

      <SpeedDialActions />
    </>
  );
};

export default FieldDistribution;
