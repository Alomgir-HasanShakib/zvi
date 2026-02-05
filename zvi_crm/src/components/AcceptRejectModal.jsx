import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import { api, handleApiError } from "@/axios/axios";
import DocumentUploadForm from "./DocumentUploadForm";

const AcceptRejectModal = ({ row, onClose, onSuccess }) => {
  const [mode, setMode] = useState(null); // accept | reject
  const [loading, setLoading] = useState(false);

  const handleReject = async () => {
    setLoading(true);
    try {
      await api.post(`/fields/field/agent/${row.id}/reject`);
      toast.success("Data rejected successfully");
      onClose();
      onSuccess();
    } catch (err) {
      handleApiError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <h3 className="text-lg font-bold mb-2">
          Field Verification
        </h3>

        {!mode && (
          <div className="flex gap-3">
            <Button
              className="bg-green-600 text-white"
              onClick={() => setMode("accept")}
            >
              Accept
            </Button>
            <Button
              variant="destructive"
              onClick={handleReject}
              disabled={loading}
            >
              Reject
            </Button>
          </div>
        )}

        {mode === "accept" && (
          <DocumentUploadForm
            fieldDataId={row.id}
            onClose={onClose}
            onSuccess={onSuccess}
          />
        )}
      </DialogContent>
    </Dialog>
  );
};

export default AcceptRejectModal;
