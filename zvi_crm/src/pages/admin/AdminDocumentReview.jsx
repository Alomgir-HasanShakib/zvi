import { useEffect, useState } from "react";
import DataTable from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import toast from "react-hot-toast";
import { api, handleApiError } from "@/axios/axios";

/* ===============================
   REJECT MODAL
================================ */
const RejectModal = ({ open, onClose, onSubmit }) => {
  const [remarks, setRemarks] = useState("");

  if (!open) return null;

  const handleSubmit = () => {
    if (!remarks.trim()) {
      toast.error("Remarks is required for rejection");
      return;
    }
    onSubmit(remarks);
    setRemarks("");
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md space-y-4">
        <h3 className="text-lg font-semibold">Reject Document</h3>

        <textarea
          className="w-full border rounded p-2"
          rows={4}
          placeholder="Enter rejection reason"
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
        />

        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button className="bg-red-600 text-white" onClick={handleSubmit}>
            Reject
          </Button>
        </div>
      </div>
    </div>
  );
};

/* ===============================
   ADMIN DOCUMENT REVIEW
================================ */
const AdminDocumentReview = () => {
  const [docs, setDocs] = useState([]);
  const [rejectId, setRejectId] = useState(null);

  const loadDocs = async () => {
    try {
      const res = await api.get("/field-review/admin/pending-documents");
      setDocs(res.data.data || []);
    } catch (err) {
      handleApiError(err);
    }
  };

  useEffect(() => {
    loadDocs();
  }, []);

  const approveDoc = async (id) => {
    try {
      await api.post(`/field-review/admin/review/${id}`, {
        action: "APPROVE",
      });
      toast.success("Document approved");
      loadDocs();
    } catch (err) {
      handleApiError(err);
    }
  };

  const rejectDoc = async (remarks) => {
    try {
      await api.post(`/field-review/admin/review/${rejectId}`, {
        action: "REJECT",
        remarks,
      });
      toast.success("Document rejected");
      setRejectId(null);
      loadDocs();
    } catch (err) {
      handleApiError(err);
    }
  };

  const columns = [
    { header: "BL Number", accessorKey: "bl_number" },
    { header: "Customer", accessorKey: "customer_name" },
    { header: "Phone", accessorKey: "customer_phone" },
    { header: "Agent", accessorKey: "agent_name" },
    { header: "Document", accessorKey: "document_type" },
    {
      header: "File",
      cell: ({ row }) => (
        <a
          href={row.original.file_url}
          target="_blank"
          rel="noreferrer"
          className="text-blue-600 underline"
        >
          View
        </a>
      ),
    },
    {
      header: "Action",
      cell: ({ row }) => (
        <div className="flex gap-2">
          <Button
            size="sm"
            className="bg-green-600 text-white"
            onClick={() => approveDoc(row.original.id)}
          >
            Approve
          </Button>
          <Button
            size="sm"
            variant="destructive"
            onClick={() => setRejectId(row.original.id)}
          >
            Reject
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6">
      <Card>
        <CardContent className="p-6 space-y-4">
          <h2 className="text-2xl font-bold">Pending Field Documents</h2>

          <DataTable columns={columns} data={docs} />
        </CardContent>
      </Card>

      <RejectModal
        open={!!rejectId}
        onClose={() => setRejectId(null)}
        onSubmit={rejectDoc}
      />
    </div>
  );
};

export default AdminDocumentReview;
