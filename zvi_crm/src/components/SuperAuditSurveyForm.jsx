import { useState } from "react";
import { Button } from "@/components/ui/button";
import { QuestionCard } from "./QuestionCard";
import { handleApiError, superAuditService } from "@/axios/axios";
import { SelectOption } from "./SelectOption";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { SingleMultiSelect } from "./SingleMultiSelect";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export function SuperAuditSurveyForm({
  questions,
  isShow,
  disposition,
  inputData,
  responses,
  setResponses,
  resetResponseData,
  auditDuration,
}) {
  const navigate = useNavigate();
  const [intro, setIntro] = useState({
    Column1:
      "নমস্কাৰ ছাৰ/মহিলা, আমি মাৰ্কেট ৰিচাৰ্চ কোম্পানীৰ। আগন্তুক বিধানসভা (বিধান সভা) নিৰ্বাচনৰ পোহৰত আমি ৰাজ্যৰ বিভিন্ন অঞ্চলত এক মতামত সমীক্ষা চলাই আছো। এই সমীক্ষা কোনো চৰকাৰী বা ৰাজনৈতিক দলৰ বাবে নহয় বিভিন্ন মিডিয়া চেনেলৰ বাবে কৰা হৈছে। আগন্তুক নিৰ্বাচন সম্পৰ্কীয় মূল বিষয়সমূহৰ বিষয়ে কেইটামান প্ৰশ্ন সুধিব পাৰোনে? [Hello Sir/Madam, we are from the market research company. We are conducting an opinion poll survey across various regions of the state in light of the upcoming assembly (Vidhan Sabha) elections. This survey is being conducted for different media channels and not for any government or political party. May I ask you a few questions about the key issues concerning the upcoming elections?]",
    Column2: "introduction",
    Column3: 1,
    Column4: "Yes",
    Input: "introduction",
    Column8: "introduction",
    Column11: "introduction",
    Column13:
      "Yes - Perfect introduction\nNot Audible - Agent did not ask the question\nNot Audible - No response\nIncomplete Introduction",
  });
  const [redFlag, setRedFlag] = useState({
    Column1: "Red_Flag",
    Column2: "red_flag",
    Column4: "Yes",
    Column8: "red_flag",
    Column13:
      "Male Participate in female interview\nActual Voter Unavailable\nMultiple Suveys From Same House\nName of MLA/MP Candidate Coming Up Suddenly\nFemale Answering Yes or No\nNot Applicable",
  });
  const [fraud, setFraud] = useState({
    Column1: "Fraud_Interviews",
    Column2: "fraud_interviews",
    Column4: "Yes",
    Column8: "fraud_interviews",
    Column13:
      "Not Applicable\nFraud Interview: Surveyors filling the form without any interview\nMimicry: For achieving Female target\nMimicry: For achieving target\nNot a voter\nFraud Interview: Surveyors talk to each other and filling the form\nInterview Taken By Multiple Responder\nCar interview: Surveyors talk to each other and filling the form\nFilling forms in a crowded place without any respondent voice.\nFraud Interview: Story Based Fraud(Surveyors talk to each other and filling the form)\nFraud Interview: Proxy Male/Female Interview (Surveyors talk to each other and filling the form",
  });
  const [respondent, setRespondent] = useState({
    Column1: "Respondent Type",
    Column2: "respondent_type",
    Column4: "Yes",
    Column8: "respondent_type",
    Column13:
      "Fully Politically Aware & Quick to Respond\nPolitically Aware but Hesitant to Share\nPolitically Aware but Won't Share Information\nCommunication Issue: Agent and Respondent Can't Understand Each Other\nNo Politically Aware\nRefused to Answer Political Questions\nThe agent tried multiple times, but the respondent refused to answer MLA or Party Name",
  });
  const [rating, setRating] = useState({
    Column1: "Rating",
    Column2: "rating",
    Column4: "Yes",
    Column8: "rating",
    Column13: "1\n2\n3\n4\n5",
  });

  // console.log(responses);

  const handleSelectChange = (questionId, value, column) => {
    console.log(questionId, value, column);
    setResponses((prev) => ({
      ...prev,
      //   [`${questionId}_${column}`]: value,
      [questionId]: value,
    }));
  };

  const handleInputChange = (questionId, value) => {
    setResponses((prev) => ({
      ...prev,
      //   [`${questionId}_input`]: value,
      [questionId]: value,
    }));
  };

  //   console.log("responses is active", responses);

  const handleSubmit = async () => {
    const formData = {
      ...responses,
      red_flag: selectedRedFlagItems.map((item) => item.label).join(", "),
      fraud_interviews: selectedFraudItems.map((item) => item.label).join(", "),
      respondent_type: selectedRespondentStyle
        .map((item) => item.label)
        .join(", "),
      disposition: disposition.disposition,
      submission_id: inputData.submission_id,
      audit_start_time: new Date(),
      audit_duration: auditDuration,
      completion_time: auditDuration,
      audited: true,
    };
    console.clear();
    console.log("formData: ", formData);
    if (validateForm(formData)) {
      console.log("Form Data is valid");
      try {
        const response = await superAuditService.createSurvey2(formData);
        if (response?.success) {
          toast.success("Survey form saved successfully");
          navigate("/super-audit");
        }
      } catch (error) {
        handleApiError(error);
      }
    }
  };

  const validateForm = (formData) => {
    if (formData.disposition === "") {
      alert("Please select a disposition.");
      return false;
    }

    if (
      [
        "audio_downloadable_playable",
        "audio_downloadable_playable_partially",
      ].includes(formData.disposition)
    ) {
      if (formData.red_flag == "") {
        alert("Please select a red flag.");
        return false;
      }

      if (formData.fraud_interviews == "") {
        alert("Please select a fraud interview.");
        return false;
      }

      if (formData.respondent_type == "") {
        alert("Please select a respondent type.");
        return false;
      }

      if (
        formData.red_flag.includes("Not Applicable") &&
        formData.fraud_interviews.includes("Not Applicable")
      ) {
        const elements = document.querySelectorAll("[data-stlx-validation]");
        for (const element of elements) {
          if (element.dataset.stlxValidation === "--") continue;
          console.log("validating ", element.dataset.stlxValidation);
          if (formData[element.dataset.stlxValidation] == "") {
            alert(
              "Invalid " +
                element.dataset.stlxValidation +
                " data.\nPlease enter valid data and try again."
            );
            return false;
          }
        }

        // if (formData.rating == "") {
        //   alert("Please select a rating.");
        //   return false;
        // }
      } else if (formData.remarks == "") {
        alert("Please enter your remarks. Then try again.");
        return false;
      }
    }

    // return false;
    return true;
  };

  //   console.log(responses);
  const [remark, setRemark] = useState("");
  const optionsRed = `Not Applicable\nMale Participate in female interview\nActual respondent not available\nMultiple Suveys From Same House\nName of MLA/MP Candidate Coming Up Suddenly\nFemale Answering Yes or No`;
  const [frauds, setFrauds] = useState("");
  const optionsFrauds = `Not Applicable\nSurveyors talk to each other and filling the form\nCar Interview: Surveyors talk to each other and filling the form\nMimicry: For achieving target\nProxy Respondent (Details Collected , Voice changes & Phone Calls)\nActual Respondent not available\nBlank Audio: Surveyors filling the form without any interview\nOnly Surveyor audio available: Surveyors filling the form without any interview\nMany agents interview a single respondents voice`;
  const optionRespondent = `Fully Politically Aware & Quick to Respond\nPolitically Aware but Hesitant to Share\nPolitically Aware but Won't Share Information\nCommunication Issue: Agent and Respondent Can't Understand Each Other\nNo Politically Aware\nThe agent tried multiple times, but the respondent refused to answer MLA or Party Name`;

  const [selectedRedFlagItems, setSelectedRedFlagItems] = useState([]);
  const [selectedFraudItems, setSelectedFraudItems] = useState([]);
  const [selectedRespondentStyle, setSelectedRespondentStyle] = useState([]);
  //   console.log(optionsFrauds.split('\n').filter(Boolean));
  const isFraud =
    selectedFraudItems?.length > 0
      ? optionsFrauds.includes(selectedFraudItems[0]?.label) &&
        !(
          selectedFraudItems
            .map((item) => item.label)
            .join(", ")
            .includes("Not Applicable") &&
          selectedRedFlagItems
            .map((item) => item.label)
            .includes("Not Applicable")
        )
      : false;

  return (
    <div className="space-y-4">
      <Card className="p-3 shadow-none border bg-white">
        <div className="space-y-4 col-span-3">
          <div>
            <Label className="text-lg font-medium leading-relaxed">
              {intro.Column1} <span className="text-red-400">*</span>
            </Label>
          </div>
          <SelectOption
            disabled={isShow}
            label="Introduction"
            column="Column13"
            options={intro.Column13}
            //   questionId={`${intro.Column2}_validation`}
            questionId={`introduction`}
            //   value={responses[`${intro.Column2}_validation`]}
            value={responses[`introduction`]}
            onChange={handleSelectChange}
            // onChange={onSelectChange}
          />
        </div>
      </Card>

      <div className="mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
        {questions.map((question, index) => {
          if (question.Column1 === "Question Text") return null;
          const updatedQuestion = {
            ...question,
            Column1: `${question.Column1} `,
          };
          return (
            <QuestionCard
              isShow={isShow}
              isFraud={isFraud}
              inputData={inputData}
              key={index}
              question={updatedQuestion}
              index={index}
              responses={responses}
              setResponses={setResponses}
              onSelectChange={handleSelectChange}
              onInputChange={handleInputChange}
            />
          );
        })}
      </div>

      <br />
      <hr className="border-b border-t-0 border-gray-400" />
      <br />
      {/* multi select //! not solved */}
      <div className="grid grid-cols-3 gap-4">
        <div>
          <Label className={"text-xl"}>
            {redFlag?.Column1} <span className="text-red-500">*</span>
          </Label>
          <div>
            <SingleMultiSelect
              isShow={isShow}
              optionsString={optionsRed}
              selected={selectedRedFlagItems}
              onChange={setSelectedRedFlagItems}
            />
          </div>
        </div>
        <div>
          <Label className={"text-xl"}>
            {fraud?.Column1} <span className="text-red-500">*</span>
          </Label>
          <SingleMultiSelect
            disabled={isShow}
            isShow={isShow}
            optionsString={optionsFrauds}
            selected={selectedFraudItems}
            onChange={setSelectedFraudItems}
          />
        </div>
        <div>
          <Label className={"text-xl"}>
            {respondent?.Column1} <span className="text-red-500">*</span>
          </Label>
          <SingleMultiSelect
            disabled={isShow}
            isShow={isShow}
            optionsString={optionRespondent}
            selected={selectedRespondentStyle}
            onChange={setSelectedRespondentStyle}
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-5">
        <div>
          <Label className={"text-xl "}>
            {rating?.Column1} <span className="text-red-500">*</span>
          </Label>

          <SelectOption
            // disabled={true}
            disabled={isShow}
            options={"1\n2\n3\n4\n5"}
            onChange={() => {
              handleInputChange(handleSelectChange);
            }}
          />
        </div>
      </div>

      <label className="mb-2 block font-semibold text-xl">
        Remark <span className="text-red-500">*</span>
      </label>
      {/* Textarea */}
      <textarea
        placeholder="Enter remarks here..."
        value={responses?.remarks}
        onChange={(e) => handleInputChange("remarks", e.target.value)}
        className="w-full border border-gray-300 rounded px-2 py-2 pr-16"
        rows={4}
      />
      <div className="flex justify-center gap-5 mt-6">
        <Button
          onClick={handleSubmit}
          className="bg-green-500 text-primary-foreground hover:bg-primary/90"
        >
          Save
        </Button>
      </div>
    </div>
  );
}
