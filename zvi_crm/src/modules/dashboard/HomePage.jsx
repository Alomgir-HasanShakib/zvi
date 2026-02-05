import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import SpeedDialActions from "@/components/SpeedDial";
import CallingCsvUpload from "@/components/CallingCsvUpload";
import FieldCsvUpload from "@/components/FieldCsvUpload";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileCheck2 } from "lucide-react";

export default function HomePage() {
  const [user, setUser] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const u = localStorage.getItem("userData");
    if (u) setUser(JSON.parse(u));
  }, []);

  return (
    <>
      <Helmet>
        <title>Stelleronix | Dashboard</title>
      </Helmet>

      {(user.role === "admin" || user.role === "superadmin") && (
        <div className="p-6 space-y-6">
          {/* ================= FIELD DOCUMENT REVIEW CTA ================= */}
          <Card className="border border-blue-200 bg-blue-50">
            <CardContent className="p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-blue-600 text-white">
                  <FileCheck2 size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-800">
                    Field Document Review
                  </h2>
                  <p className="text-sm text-gray-600 mt-1 max-w-xl">
                    Review documents uploaded by field agents (Aadhaar, PAN,
                    Selfie, etc). Approve or reject submissions to complete
                    field verification.
                  </p>
                </div>
              </div>

              <Button
                onClick={() => navigate("/field/document-review")}
                className="bg-blue-600 text-white hover:bg-blue-700 whitespace-nowrap"
              >
                Review Documents
              </Button>
            </CardContent>
          </Card>

          {/* ================= CSV UPLOAD SECTION ================= */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <CallingCsvUpload />
            <FieldCsvUpload />
          </div>
        </div>
      )}

      <SpeedDialActions />
    </>
  );
}
