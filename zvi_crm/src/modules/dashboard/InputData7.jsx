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

export function InputData7() {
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
      {/* <div className="p-6 space-y-6 ">
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-2 gap-6">
            <div>
              <FormInput
                label={`If the NDA (BJP + JDU + LJP(R) + RLM + HAMS + RLJP) alliance comprising BJP(BJP), Lok Janshakti Party(Ram Villas)(LJP(R)), Rashtriya Lok Morcha (RLM), Hindustani Awam Morcha Secular (HAMS), Rashtriya Lok Janshakti Party (RLJP) and Janata Dal (United) (JDU) Contest the election together from your assembly and a Janata Dal (United) (JDU) candidate contests from the alliance, then which party will you vote for?(alliance_2_vs)*`}
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
                placeholder={`Janata Dal (United) from BJP Alliance (JDU)`}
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

              <FormInput
                name="uniqueId"
                value={formData.uniqueId}
                onChange={handleInputChange("uniqueId")}
              />
            </div>
            <div>
              <Label htmlFor="message-2">
                Scenario_Question_Respondent_Type*
              </Label>
              <Textarea
                placeholder="Somewhat aware Fully Politically Aware & Quick to Respond Politically Aware but Hesitant to Share Politically Aware but Wont't Share Information Communication issue. Agent and Responder No Politically Aware Refused to Answer Political Question."
                id="message-2"
                required
              />
            </div>
          </div>
        </div>
      </div> */}
      {/* <div className="p-6 space-y-6 ">
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-2 gap-6">
            <div>
              <FormInput
                label="Do you know local MLA ? do you know ? (mla_awareness)*"
                name="uniqueId"
                value={formData.uniqueId}
                onChange={handleInputChange("uniqueId")}
                placeholder={`Yes`}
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
                label={`Do you want to change your current MLA ? (mla_change)*`}
                name="voterId"
                value={formData.voterId}
                onChange={handleInputChange("voterId")}
                placeholder={`No`}
              />

              <FormSelect
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
              <FormInput
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
            </div>
          </div>
        </div>
      </div> */}
      <div className="p-6 space-y-6 ">
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div>
              <FormInput
                label="यदि आज की तारीख में लोक सभा चुनाव होते हैं तो आप कौनसी पार्टी को वोट देंगे? DO NOT READ THE OPTIONS [Note:- ऑप्शंस को मत पढ़िए।] (voting_intention_party)*"
                // label="How satisfied or dissatisfied are you with the work of your local MLA[MLA Name] ? DO NOT READ THE OPTIONS[Note: Do not read the options] (mla_satisfaction)*"
                name="uniqueId"
                value={formData.uniqueId}
                onChange={handleInputChange("uniqueId")}
                placeholder="Completely Satisfied"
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
                label={`2019 में हुए विधायक और मुख्यमंत्री वाले चुनाव में आपने किस प्रत्याशी को वोट दिया था?(vs_past_candidate)*`}
                // label={`Which candidate did you vote for in the MLA and Chief Minister elections held in 20207(vs_past_candidate)*`}
                name="voterId"
                value={formData.voterId}
                onChange={handleInputChange("voterId")}
                placeholder={`debashis roy`}
              />
              <FormInput
                name="voterId"
                value={formData.voterId}
                onChange={handleInputChange("voterId")}
                placeholder={`-- Question Validations --`}
              />

              <FormSelect
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
              <FormInput
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
            </div>
            <div>
              <FormInput
                label={`2019 में हुए विधायक और मुख्यमंत्री वाले चुनाव में आपने किस पार्टी को वोट दिया था?(vs_past_party)*`}
                // label={`Which party did you vote for in the MLA and Chief Minister elections held in 20207(vs_past_party)*`}
                name="voterId"
                value={formData.voterId}
                onChange={handleInputChange("voterId")}
                placeholder={`BJP`}
              />
              <FormInput
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
                placeholder={`-- Question Validations --`}
              />

              <FormSelect
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
              <FormInput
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
              <Label htmlFor="message-2">VS_Past_Respondent_Type*</Label>
              <Textarea
                placeholder="Somewhat aware Fully Politically Aware & Quick to Respond Politically Aware but Hesitant to Share Politically Aware but Wont't Share Information Communication issue. Agent and Responder No Politically Aware Refused to Answer Political Question."
                id="message-2"
                required
              />
            </div>
            <div>
              <FormInput
                label={`2024 में हुए सांसद और प्रधानमंत्री वाले चुनाव में आपने किस प्रत्याशी को वोट दिया था?(Is_past_candidate)*`}
                // label={`Which candidate did you vote for in the 2024 MP and Prime Minister elections ?(Is_past_candidate)*`}
                name="voterId"
                value={formData.voterId}
                onChange={handleInputChange("voterId")}
                placeholder={`JITAN RAM MANJHI`}
              />
              <FormInput
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
                placeholder={`-Questions Validations-`}
              />

              <FormSelect
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
              <FormInput
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
            </div>
            <div>
              <FormInput
                label={`2024 में हुए सांसद और प्रधानमंत्री वाले चुनाव में आपने कौनसी पार्टी को वोट दिया था?. (is_past_party)(alliance_1_vs)*`}
                // label={`Which party did you vote for in the 2024 MP and Prime Minister elections? (is_past_party)(alliance_1_vs)*`}
                name="voterId"
                value={formData.voterId}
                onChange={handleInputChange("voterId")}
                placeholder={`HAM(S)`}
              />

              <FormInput
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
                placeholder="- Questions Validations -"
              />
              <FormSelect
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />

              <FormInput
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
    </>
  );
}
