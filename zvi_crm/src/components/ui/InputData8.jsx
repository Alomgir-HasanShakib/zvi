import { FormInput } from "@/components/ui/form-input";
import { FormSelect } from "@/components/ui/form-select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@radix-ui/react-dropdown-menu";
import { useState } from "react";

const dispositionOptions = [
  { value: "valid", label: "Valid" },
  { value: "invalid", label: "Invalid" },
  { value: "unclear", label: "Unclear" },
];

export function InputData8() {
  const [formData, setFormData] = useState({
    uniqueId: "",
    collectorEmail: "",
    fa: "",
    constituencyNumber: "",
    duration: "",
    teamId: "",
    vidhanSabha: "",
    voterId: "",
    disposition: "",
  });

  const handleInputChange = (field) => (value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <>
      <div className="p-6 space-y-6 ">
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="message-2">Ls_Past_Respondent_Type*</Label>
              <Textarea
                placeholder="Somewhat aware Fully Politically Aware & Quick to Respond Politically Aware but Hesitant to Share Politically Aware but Wont't Share Information Communication issue. Agent and Responder No Politically Aware Refused to Answer Political Question."
                id="message-2"
                required
              />
            </div>
            <div>
              <FormInput
                label={`देश के वर्तमान प्रधानमंत्री श्री नरेंद्र मोदी के अभी तक के कामकाज से आप कितने संतुष्ट या असंतुष्ट हैं? Read All The Options [Note:- सभी ऑप्शंस को ध्यान से पढ़े](pm_satisfaction)*`}
                // label={`How satisfied or dissatisfied are you with the work done so far by the Prime Minister of India. Shri Narendra Modi? Read All The Options [Note: Read all the options carefully](pm_satisfaction)*`}
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
                placeholder={`Completely Satisfied`}
              />

              <FormSelect
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />

              <FormInput
                name="uniqueId"
                value={formData.uniqueId}
                onChange={handleInputChange("uniqueId")}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="p-6 space-y-6 ">
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-2 gap-6">
            <div>
              <FormInput
                label="अब आने वाले सवालों मेँ आपसे विभिन्न सरकारों के कामकाज पर आपकी राय लूंगा | राज्य के वर्तमान मुख्यमंत्री श्री हेमन्त सोरेन के अभी तक के कामकाज से आप कितने संतुष्ट या असंतुष्ट हैं? Read All The Options [Note:- सभी ऑप्शंस को ध्यान से पढ़े](cm_satisfaction)*"
                // label="How satisfied or dissatisfied are you with the work done as far by Bihar Chief Minister Mr. Nitish Kumar? Read All The Options[Note: Read all the options carefully](cm_satisfaction)*"
                name="uniqueId"
                value={formData.uniqueId}
                onChange={handleInputChange("uniqueId")}
                placeholder={`Completely satisfied`}
              />

              <FormSelect
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />

              <FormInput
                name="uniqueId"
                value={formData.uniqueId}
                onChange={handleInputChange("uniqueId")}
              />
            </div>
            <div>
              <FormInput
                label={`Was the voter (Respondent) aware of the interview questions?(respondent_awareness_1)*`}
                name="voterId"
                value={formData.voterId}
                onChange={handleInputChange("voterId")}
              />

              <FormSelect
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
              <FormSelect
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="p-6 space-y-6 ">
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-2 gap-6">
            <div>
              <FormInput
                label="Was there someone else with the voter (Respondent) during the interview(respondent_awareness_2)*"
                name="uniqueId"
                value={formData.uniqueId}
                onChange={handleInputChange("uniqueId")}
              />

              <FormSelect
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
              <FormSelect
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
            </div>
            <div>
              <FormInput
                label={`Did the voter (Respondent) answer all the questions himself during the  interview?(respondent_awareness_3)*`}
                name="voterId"
                value={formData.voterId}
                onChange={handleInputChange("voterId")}
              />

              <FormSelect
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
              <FormSelect
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="p-6 space-y-6 ">
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div>
              <FormSelect
                label={`Response Style(flag_1)*`}
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
            </div>
            <div>
              <FormSelect
                label={`Inconsistent Gender in interview(flag_5)*`}
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
            </div>
            <div>
              <FormSelect
                label={`Respondent Age Not Matching Voice(flag_6)*`}
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="p-6 space-y-6 ">
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div>
              <FormSelect
                label={`Repeated/Similar Voice of Respondents(flag_7)*`}
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
            </div>
            <div>
              <FormSelect
                label={`Rapid/Frequent Responses Without interruption(Non Political & questions Both)(flag_8)*`}
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
            </div>
            <div>
              <FormSelect
                label={`Group Interview(flag_9)*`}
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="p-6 space-y-6 ">
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div>
              <FormSelect
                label={`Noise Level(flag_10)*`}
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
            </div>
            <div>
              <FormSelect
                label={`Mimcry(flag_2)*`}
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
            </div>
            <div>
              <FormSelect
                label={`Audio Inconsistency(flag_3)*`}
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="p-6 space-y-6 ">
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div>
              <FormSelect
                label={`Audio Mute*`}
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="p-6 space-y-6 ">
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-2 gap-6">
            <div>
              <FormSelect
                label={`Rapid questioning - Does not give a chance to the interviewer think before answering*`}
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
            </div>

            <div>
              <FormSelect
                label={`Has the interviewer tried to convince the respondent to answer(convincing)*`}
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="p-6 space-y-6 ">
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div>
              <Label htmlFor="message-2">Red Style(response_style)*</Label>
              <Textarea
                placeholder="Male Participate in female interview Actual Voter Unavailable Multiple Surveys From Same House Name of MLP/Mp Candidate Coming Up Female Answering Yes or No Compromised on BJP compromised on INC"
                id="message-2"
                required
              />
            </div>
            <div>
              <Label htmlFor="message-2">
                Inconsistent Gender in Interview*
              </Label>
              <Textarea
                placeholder="Surveyors talk to each other and filling the Car interview Surveyors talk to each other Mimicry.For achieving target Proxy Respondent (Details Collected. Vote Actual Respondent not available Blank Audio Surveyors filling the form with only surveyor audion available Surveyor)"
                id="message-2"
                required
              />
            </div>
            <div>
              <Label htmlFor="message-2">
                Respondents age is not matching with his voice*
              </Label>
              <Textarea
                placeholder="Somewhat aware Fully Politically Aware & Quick to Respond Politically Aware but Hesitant to Share Politically Aware but Won't Share information Communication issue. Agent and Respondent No Politically Aware Refused to Answer Political Questions."
                id="message-2"
                required
              />
            </div>
          </div>
        </div>
      </div>
      <div className="p-6 space-y-6 ">
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div>
              <FormInput label={`rating*`} />
              <FormSelect
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
            </div>
          </div>
          <hr />
          <div>
            <Label htmlFor="message-2">Remark*</Label>
            <Textarea placeholder="" id="message-2" required />
          </div>
        </div>
      </div>
    </>
  );
}
