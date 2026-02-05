import { useEffect, useState } from "react";
import { handleApiError, feedbackCallService } from "@/axios/axios";
import { FormInput } from "@/components/ui/form-input";
import { useNavigate, useParams } from "react-router-dom";
import LocalStorageService from "@/utils/localStorage";
import { Helmet } from "react-helmet-async";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { SelectOption } from "@/components/SelectOption";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import { Textarea } from "@/components/ui/textarea";

const dispositionOptions = [
  "Call Disconnected",
  "Ringing",
  "Not Reachable",
  "Invalid Number",
  "Number Busy",
  "Voice Issue",
  "Incomplete Form",
  "Switched Off",
  "Not A Voter",
  "Complete",
  "Multiple Survey",
  "Wrong Number",
  "Call Back",
  "Incoming Calls Not Avai",
  "DO NOT CALL",
  "Test Call",
  "Language Barrier",
  "Call forwarded on another",
];
// need to add keys

export function DataProcessFeedbackCall() {
  const navigate = useNavigate();
  const [formDefs, setFormDefs] = useState([
    {
      sn: 0,
      t: "Opening Script",
      q: {
        label:
          "নমস্কাৰ সাৰ, মই ধ্ৰুৱ ৰিচাৰ্চৰ কুৱালিটি টীমৰ পৰা পীয়ূষ কৈ আছোঁ আৰু এইটো এটা ফিডবেক কল।",
        important: false,
      },
    },
    {
      sn: 1,
      t: "Consent",
      q: {
        label: "Consent",
        important: true,
      },
      a: {
        key: "consent",
        label: "Answer",
        type: "select",
        options: "Yes\nNo",
        important: true,
      },
    },
    {
      sn: 100,
      t: "Ending Script",
      q: {
        label:
          "ধ্ৰুৱ ৰিচাৰ্চত আপোনাৰ সময় দিয়াৰ বাবে ধন্যবাদ। আপোনাৰ দিনটো শুভ হওক।",
        important: false,
      },
    },
  ]);

  const [responses, setResponses] = useState({
    consent: "",
    disposition: "",
    remarks: "",
  });

  const [disabledStates, setDisabledStates] = useState({});

  const [hiddenSns, setHiddenSns] = useState([]);
  const { id } = useParams();
  const userData = LocalStorageService.getUser();
  const [inputData, setInputData] = useState({});
  const [initiateCallDisabled, setInitiateCallDisabled] = useState(false);

  useEffect(() => {
    const startFeedbackCallProcess = async () => {
      try {
        const response = await feedbackCallService.startFeedbackCallProcess(id);
        console.log("Feedback call input data", response.data);
        if (response?.success) {
          setInputData(response?.data);
          checkValidationOnChange();
        }
      } catch (error) {
        handleApiError(error);
      }
    };
    if (userData) {
      startFeedbackCallProcess();
      checkValidationOnChange();
    }
  }, []);

  useEffect(() => {
    const feedbackDefs = Object.keys(inputData)
      .filter(
        (key) =>
          key.toLowerCase().includes("feedback") &&
          key !== "feedback_call_status" &&
          inputData[key]
      )
      .map((key, idx) => ({
        sn: idx + 2,
        t: key,
        q: {
          label: key,
          important: true,
        },
        res: {
          key: key,
        },
        a: {
          key: key.toLowerCase() + "_validation",
          label: "Answer",
          type: "select",
          options:
            "Admit their mistake\nNot admit the mistake and asking for proof\nInput Blank",
          important: true,
        },
      }));

    setFormDefs([
      {
        sn: 0,
        t: "Opening Script",
        q: {
          label:
            "নমস্কাৰ সাৰ, মই ধ্ৰুৱ ৰিচাৰ্চৰ কুৱালিটি টীমৰ পৰা পীয়ূষ কৈ আছোঁ আৰু এইটো এটা ফিডবেক কল।",
          important: false,
        },
      },
      {
        sn: 1,
        t: "Consent",
        q: {
          label: "Consent",
          important: true,
        },
        a: {
          key: "consent",
          label: "Answer",
          type: "select",
          options: "Yes\nNo",
          important: true,
        },
      },
      ...feedbackDefs,
      {
        sn: 100,
        t: "Ending Script",
        q: {
          label:
            "ধ্ৰুৱ ৰিচাৰ্চত আপোনাৰ সময় দিয়াৰ বাবে ধন্যবাদ। আপোনাৰ দিনটো শুভ হওক।",
          important: false,
        },
      },
    ]);
  }, [inputData]);

  const resetResponseData = () => {
    setResponses((prev) => {
      const newResponses = {};
      Object.keys(prev).forEach((key) => {
        newResponses[key] = "";
      });
      return newResponses;
    });
  };

  const checkValidationOnChange = async (
    questionId = undefined,
    value = undefined
  ) => {
    console.log(questionId, value);
    console.log("disabledStates: ", disabledStates);
    console.log("responses: ", responses);

    let localResponses = { ...responses };
    if (questionId === "consent" && value === "No")
      localResponses = {
        consent: value,
        disposition: localResponses.disposition,
        remarks: localResponses.remarks,
      };

    if (questionId && value !== undefined && value != null)
      localResponses[questionId] = value;

    setHiddenSns(
      localResponses.consent === "Yes"
        ? []
        : [
            ...formDefs
              .filter(
                (formDef) =>
                  formDef.sn !== 0 && formDef.sn !== 1 && formDef.sn !== 100
              )
              .map((formDef) => formDef.sn),
          ]
    );
    setResponses(localResponses);
  };

  const resetFormInputSection = async (sn) => {
    const formDef = formDefs.find((formDef) => formDef.sn === sn);
    const localResponses = responses;
    if (formDef) {
      if (formDef.a && formDef.a.key) localResponses[formDef.a.key] = "";
      if (formDef.actual && formDef.actual.key)
        localResponses[formDef.actual.key] = "";
    }
    setResponses(localResponses);
  };

  const handleInputChange = (questionId, value, c = "", d = "") => {
    setResponses((prev) => ({
      ...prev,
      [questionId]: value,
    }));
    checkValidationOnChange(questionId, value);
  };

  const submitResponse = async () => {
    try {
      console.clear();
      console.log("Submitting responses: ", responses);

      if (validateForm(responses)) {
        const response = await feedbackCallService.submitResponse(
          id,
          responses
        );
        console.log("Feedback call response data", response.data);
        if (response?.success) {
          if (response?.success) {
            toast.success("Feedback call form saved successfully");
            navigate("/feedback-call");
          }
        }
      }
    } catch (error) {
      handleApiError(error);
    }
  };

  const validateForm = (formData) => {
    if (formData.disposition === "") {
      alert("Please select a disposition.");
      return false;
    }
    if (formData.consent === "No") {
      return true;
    }

    const elements = document.querySelectorAll("[data-stlx-validation]");
    for (const element of elements) {
      if (element.dataset.stlxValidation === "--") continue;
      console.log("validating ", element.dataset.stlxValidation);
      if (!formData[element.dataset.stlxValidation]) {
        alert(
          "Invalid " +
            element.dataset.stlxValidation +
            " data.\nPlease enter valid data and try again."
        );
        return false;
      }
    }

    // return false;
    return true;
  };

  const initiateCall = async () => {
    setInitiateCallDisabled(true);
    try {
      const response = await feedbackCallService.initiateCall(
        inputData.phone_no,
        inputData.submission_id
      );
      console.log(response);
      setTimeout(() => {
        setInitiateCallDisabled(false);
      }, 60000);
    } catch (e) {
      setInitiateCallDisabled(false);
    }
  };

  const toLocalDateTimeStr = (datetime) => {
    const d = new Date(datetime);
    return d.toLocaleDateString() + " " + d.toLocaleTimeString();
  };

  return (
    <>
      <Helmet>
        <title>Stelleronix | Feedback Call Data Process</title>
      </Helmet>

      <div className="mb-4">
        <span className="text-gray-500">Feedback Call Data Process</span>
      </div>

      <div className="p-6 space-y-6 bg-white rounded-lg shadow">
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <FormInput
              label="Unique ID"
              name="submission_id"
              value={inputData.submission_id}
              readonly
              disabled
            />
            <FormInput
              label="Date"
              name="date"
              value={inputData.date}
              readonly
              disabled
            />
            <FormInput
              label="Batch Slot"
              name="batch_slot"
              value={toLocalDateTimeStr(inputData.batch_slot)}
              readonly
              disabled
            />
            <FormInput
              label="FA Name"
              name="fa_name"
              value={inputData.fa_name}
              readonly
              disabled
            />
            <FormInput
              label="TL ID"
              name="tl_id"
              value={inputData.tl_id}
              readonly
              disabled
            />
            <FormInput
              label="Project / Study "
              name="project"
              value={inputData.project}
              readonly
              disabled
            />
            <div className="flex items-end gap-2">
              <FormInput
                label="Phone No"
                name="phone_no"
                className={"grow"}
                value={inputData.phone_no}
                readonly
                disabled
              />
              <Button
                onClick={initiateCall}
                disabled={initiateCallDisabled}
                className="bg-green-500 text-primary-foreground hover:bg-primary/90"
                type="button"
              >
                Initiate Call
              </Button>
            </div>
          </div>
        </div>

        <hr className="border-b border-t-0 border-gray-400" />

        <div className="space-y-6">
          {formDefs.map((formDef) =>
            !hiddenSns.includes(formDef.sn) ? (
              <Card className="p-6 max-w-4xl">
                <div className="space-y-4">
                  {formDef.t ? (
                    <p className="text-gray-500 font-bold text-sm mb-2">
                      {formDef.t}
                    </p>
                  ) : (
                    ""
                  )}
                  <Label className="text-lg font-medium leading-relaxed">
                    {formDef.q.label}
                    {formDef.q.important ? (
                      <span className="text-red-400"> *</span>
                    ) : (
                      ""
                    )}
                  </Label>
                  {formDef.res ? (
                    <p>{inputData[formDef.res.key]}</p>
                    // <Input
                    //   className={
                    //     "border border-black outline-none focus:outline-none disabled:opacity-100 bg-gray-200"
                    //   }
                    //   disabled={true}
                    //   placeholder="No Input"
                    //   value={inputData[formDef.res.key]}
                    // />
                  ) : (
                    ""
                  )}
                  {formDef.a ? (
                    formDef.a.type === "select" ? (
                      <div>
                        <SelectOption
                          label={
                            <span>
                              {formDef.a.label ? formDef.a.label : ""}
                              {formDef.a.important ? (
                                <span className="text-red-500">*</span>
                              ) : (
                                ""
                              )}
                            </span>
                          }
                          data-stlx-validation={
                            disabledStates[formDef.a.key] ? "--" : formDef.a.key
                          }
                          questionId={formDef.a.key}
                          disabled={disabledStates[formDef.a.key]}
                          options={formDef.a.options}
                          onChange={handleInputChange}
                          value={responses[formDef.a.key] || ""}
                        />
                      </div>
                    ) : formDef.a.type === "text" ? (
                      <div>
                        <Label>
                          {
                            <span>
                              {formDef.a.label ? formDef.a.label : ""}
                              {formDef.a.important ? (
                                <span className="text-red-500">*</span>
                              ) : (
                                ""
                              )}
                            </span>
                          }
                        </Label>
                        <Input
                          className={
                            "border border-black outline-none focus:outline-none disabled:opacity-100 bg-gray-200"
                          }
                          data-stlx-validation={
                            disabledStates[formDef.a.key] ? "--" : formDef.a.key
                          }
                          disabled={disabledStates[formDef.a.key]}
                          placeholder="Enter actual information"
                          onChange={(e) =>
                            handleInputChange(formDef.a.key, e.target.value)
                          }
                          value={responses[formDef.a.key] || ""}
                        />
                      </div>
                    ) : (
                      ""
                    )
                  ) : (
                    ""
                  )}
                  {formDef.actual ? (
                    formDef.actual.type === "text" ? (
                      <div>
                        <Label>
                          {
                            <span>
                              {formDef.actual.label ? formDef.actual.label : ""}
                              {formDef.actual.important ? (
                                <span className="text-red-500">*</span>
                              ) : (
                                ""
                              )}
                            </span>
                          }
                        </Label>
                        {disabledStates[formDef.actual.key]}
                        <Input
                          className={
                            "border border-black outline-none focus:outline-none disabled:opacity-100 bg-gray-200"
                          }
                          data-stlx-validation={
                            disabledStates[formDef.actual.key]
                              ? "--"
                              : formDef.actual.key
                          }
                          disabled={disabledStates[formDef.actual.key]}
                          placeholder="Enter actual information"
                          onChange={(e) =>
                            handleInputChange(
                              formDef.actual.key,
                              e.target.value
                            )
                          }
                          value={responses[formDef.actual.key] || ""}
                        />
                      </div>
                    ) : (
                      ""
                    )
                  ) : (
                    ""
                  )}
                </div>
              </Card>
            ) : (
              ""
            )
          )}
          <Card className="p-6 max-w-4xl">
            <div className="space-y-4">
              <p className="text-gray-500 font-bold text-sm mb-2">
                CRM Disposition
              </p>
              <div>
                <SelectOption
                  label={
                    <span>
                      CRM Disposition
                      <span className="text-red-500">*</span>
                    </span>
                  }
                  data-stlx-validation="disposition"
                  questionId="disposition"
                  options={dispositionOptions.join("\n")}
                  onChange={handleInputChange}
                  value={responses.disposition || ""}
                />
              </div>
            </div>
          </Card>
          <Card className="p-6 max-w-4xl">
            <div className="space-y-4">
              <p className="text-gray-500 font-bold text-sm mb-2">Remarks</p>
              <div>
                <Textarea
                  label={
                    <span>
                      Remarks
                      <span className="text-red-500">*</span>
                    </span>
                  }
                  questionId="remarks"
                  onChange={(e) => handleInputChange("remarks", e.target.value)}
                  value={responses.remarks || ""}
                />
              </div>
            </div>
          </Card>
        </div>

        <hr className="border-b border-t-0 border-gray-400" />

        <div className="text-center">
          <Button
            className="bg-green-500 text-primary-foreground hover:bg-primary/90"
            onClick={submitResponse}
          >
            Submit Response
          </Button>
        </div>
      </div>
    </>
  );
}

export default DataProcessFeedbackCall;
