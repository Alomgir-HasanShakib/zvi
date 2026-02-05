import { useState } from "react";
import toast from "react-hot-toast";
import { X } from "lucide-react";

const AcceptRejectPage = () => {
  const [decision, setDecision] = useState(null); // accept | reject
  const [files, setFiles] = useState([]);

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files);

    // merge with previous (avoid duplicates by name + size)
    setFiles((prev) => {
      const map = new Map();
      [...prev, ...selected].forEach((file) => {
        map.set(file.name + file.size, file);
      });
      return Array.from(map.values());
    });

    e.target.value = null; // reset input
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (decision === "accept" && files.length === 0) {
      toast.error("At least one document is required.");
      return;
    }

    console.log({
      decision,
      files,
    });

    toast.success("Submitted successfully");
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <h2 className="text-2xl font-semibold mb-6 text-center">
        Decision
      </h2>

      {/* Accept / Reject Cards */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <button
          onClick={() => setDecision("accept")}
          className={`border rounded-xl p-6 text-center transition ${
            decision === "accept"
              ? "border-green-600 bg-green-50"
              : "hover:border-green-400"
          }`}
        >
          <p className="text-lg font-medium text-green-700">
            Accept
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Upload supporting documents
          </p>
        </button>

        <button
          onClick={() => setDecision("reject")}
          className={`border rounded-xl p-6 text-center transition ${
            decision === "reject"
              ? "border-red-600 bg-red-50"
              : "hover:border-red-400"
          }`}
        >
          <p className="text-lg font-medium text-red-700">
            Reject
          </p>
          <p className="text-sm text-gray-500 mt-1">
            No document required
          </p>
        </button>
      </div>

      {/* Upload Section */}
      {decision === "accept" && (
        <div className="mb-6">
          <label className="block mb-2 font-medium">
            Upload Documents (minimum 1)
          </label>

          <div className="border-2 border-dashed rounded-xl p-6 text-center">
            <input
              type="file"
              multiple
              onChange={handleFileChange}
              className="hidden"
              id="fileUpload"
            />
            <label
              htmlFor="fileUpload"
              className="cursor-pointer text-blue-600 font-medium"
            >
              Click to select files
            </label>
            <p className="text-sm text-gray-500 mt-1">
              You can select multiple files
            </p>
          </div>

          {/* Selected Files Preview */}
          {files.length > 0 && (
            <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-4">
              {files.map((file, index) => {
                const isImage = file.type.startsWith("image/");
                const preview = isImage
                  ? URL.createObjectURL(file)
                  : null;

                return (
                  <div
                    key={index}
                    className="relative border rounded-lg p-2 bg-gray-50"
                  >
                    {/* Remove button */}
                    <button
                      onClick={() => removeFile(index)}
                      className="absolute top-1 right-1 bg-white rounded-full p-1 shadow"
                    >
                      <X size={14} />
                    </button>

                    {/* Preview */}
                    {isImage ? (
                      <img
                        src={preview}
                        alt={file.name}
                        className="h-24 w-full object-cover rounded"
                      />
                    ) : (
                      <div className="h-24 flex items-center justify-center text-sm text-gray-600 bg-white rounded">
                        {file.name}
                      </div>
                    )}

                    <p className="text-xs mt-1 truncate">
                      {file.name}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Submit Button */}
      {decision && (
        <button
          onClick={handleSubmit}
          className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium"
        >
          Submit
        </button>
      )}
    </div>
  );
};

export default AcceptRejectPage;
