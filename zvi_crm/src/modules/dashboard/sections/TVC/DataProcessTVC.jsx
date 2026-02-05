import { useEffect, useState } from "react";
import { callService, handleApiError } from "@/axios/axios";
import { FormInput } from "@/components/ui/form-input";
import { useNavigate, useParams } from "react-router-dom";
import LocalStorageService from "@/utils/localStorage";
import { Helmet } from "react-helmet-async";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import SelectOptionTvc from "./SelectOptionTvc";

export default function DataProcessTVC() {
  const navigate = useNavigate();
  const { id } = useParams(); // call_data_id
  const userData = LocalStorageService.getUser();

  const [inputData, setInputData] = useState({});
  const [formData, setFormData] = useState({
    disposition: "",
    subDisposition: "",
  });
  const [initiateCallDisabled, setInitiateCallDisabled] = useState(false);

  /* ===============================
     START CALLING PROCESS
  ================================ */
  useEffect(() => {
    const startProcess = async () => {
      try {
        const res = await callService.startCallingProcess(id);
        if (res?.success) {
          setInputData(res.data);
        }
      } catch (err) {
        handleApiError(err);
      }
    };

    if (userData && id) startProcess();
  }, [id]);

  /* ===============================
     DISPOSITION OPTIONS
  ================================ */
  const dispositionOptions = [
    "Positive Dispositions",
    "Neutral / Pending Dispositions",
    "Negative Dispositions",
  ];

  const subOptions = {
    "Positive Dispositions": [
      "Payment Collected",
      "Part Payment Collected",
      "Payment Promised (PTP)",
      "Settlement Done",
    ],
    "Neutral / Pending Dispositions": [
      "Call Back Scheduled",
      "Follow-Up Required",
      "Awaiting Confirmation",
    ],
    "Negative Dispositions": [
      "Refused to Pay",
      "Financial Problem",
      "Not Reachable",
      "Wrong Number",
    ],
  };

  /* ===============================
     HANDLERS
  ================================ */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "disposition" ? { subDisposition: "" } : {}),
    }));
  };

  const validateForm = () => {
    if (!formData.disposition) {
      toast.error("Please select disposition");
      return false;
    }
    if (!formData.subDisposition) {
      toast.error("Please select sub-disposition");
      return false;
    }
    return true;
  };

  /* ===============================
     INITIATE CALL
  ================================ */
  const initiateCall = async () => {
    setInitiateCallDisabled(true);
    try {
      await callService.initiateCall(id);
      toast.success("Call initiated");
      setTimeout(() => setInitiateCallDisabled(false), 60000);
    } catch (err) {
      setInitiateCallDisabled(false);
      handleApiError(err);
    }
  };

  /* ===============================
     SUBMIT RESPONSE
  ================================ */
  const submitResponse = async () => {
    if (!validateForm()) return;

    try {
      await callService.submitResponse(id, {
        disposition: formData.disposition,
        sub_disposition: formData.subDisposition,
      });

      toast.success("Response submitted successfully");
      navigate("/tvc");
    } catch (err) {
      handleApiError(err);
    }
  };

  /* ===============================
     UI
  ================================ */
  return (
    <>
      <Helmet>
        <title>Stelleronix | Calling Process</title>
      </Helmet>

      <div className="p-6 space-y-6 bg-white rounded-lg shadow">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <FormInput label="BL Number" value={inputData.agreement_no} disabled />
          <FormInput label="Customer Name" value={inputData.customer_name} disabled />
          <FormInput label="Scheme" value={inputData.scheme} disabled />
          <FormInput label="Profession" value={inputData.profession} disabled />
          <FormInput label="Loan Amount" value={inputData.loan_amount} disabled />
          <FormInput label="ROI" value={inputData.roi} disabled />
          <FormInput label="Tenure" value={inputData.tenure} disabled />
          <FormInput label="State" value={inputData.state} disabled />

          <div className="flex items-end gap-3 col-span-2">
            <FormInput label="Phone No" value={inputData.mobile} disabled />
            <Button
              onClick={initiateCall}
              disabled={initiateCallDisabled}
              className="bg-green-600"
            >
              Initiate Call
            </Button>
          </div>
        </div>

        <hr />

        <Card className="p-6 max-w-3xl">
          <SelectOptionTvc
            label="Disposition"
            name="disposition"
            value={formData.disposition}
            options={dispositionOptions.join("\n")}
            onChange={handleChange}
          />

          {formData.disposition && (
            <SelectOptionTvc
              label="Sub Disposition"
              name="subDisposition"
              value={formData.subDisposition}
              options={subOptions[formData.disposition].join("\n")}
              onChange={handleChange}
            />
          )}
        </Card>

        <div className="text-center">
          <Button className="bg-blue-600" onClick={submitResponse}>
            Submit Response
          </Button>
        </div>
      </div>
    </>
  );
}
