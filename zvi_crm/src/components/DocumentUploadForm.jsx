import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import toast from "react-hot-toast";
import { api, handleApiError } from "@/axios/axios";

const DocumentUploadForm = ({ fieldDataId, onClose, onSuccess }) => {
  const [files, setFiles] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, files } = e.target;
    setFiles((prev) => ({
      ...prev,
      [name]: files[0],
    }));
  };

  const handleSubmit = async () => {
    if (!files.AADHAR && !files.PAN && !files.SELFIE) {
      toast.error("Please upload at least one document");
      return;
    }

    const formData = new FormData();
    Object.entries(files).forEach(([type, file]) => {
      if (file) {
        formData.append("files", file);
        formData.append("document_types", type);
      }
    });

    setLoading(true);
    try {
      await api.post(
        `/fields/field/agent/${fieldDataId}/accept`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      toast.success("Documents uploaded & case completed");
      onClose();
      onSuccess();
    } catch (err) {
      handleApiError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 mt-4">

      {/* AADHAR */}
      <div className="space-y-1">
        <Label className="font-medium">
          Aadhar Card (Identity Proof)
        </Label>
        <Input
          type="file"
          name="AADHAR"
          accept="image/*,.pdf"
          onChange={handleChange}
        />
        <p className="text-xs text-gray-500">
          Upload clear photo or PDF of Aadhar card
        </p>
      </div>

      {/* PAN */}
      <div className="space-y-1">
        <Label className="font-medium">
          PAN Card
        </Label>
        <Input
          type="file"
          name="PAN"
          accept="image/*,.pdf"
          onChange={handleChange}
        />
        <p className="text-xs text-gray-500">
          Upload PAN card image or PDF
        </p>
      </div>

      {/* SELFIE */}
      <div className="space-y-1">
        <Label className="font-medium">
          Selfie / Live Photo
        </Label>
        <Input
          type="file"
          name="SELFIE"
          accept="image/*"
          onChange={handleChange}
        />
        <p className="text-xs text-gray-500">
          Take or upload a clear selfie of the customer
        </p>
      </div>

      <Button
        onClick={handleSubmit}
        disabled={loading}
        className="bg-green-600 text-white w-full"
      >
        {loading ? "Submitting..." : "Submit & Complete"}
      </Button>
    </div>
  );
};

export default DocumentUploadForm;
