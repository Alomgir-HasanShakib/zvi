import { FormInput } from "@/components/ui/form-input";
import { FormSelect } from "@/components/ui/form-select";
import { useState } from "react";

const dispositionOptions = [
  { value: "valid", label: "Valid" },
  { value: "invalid", label: "Invalid" },
  { value: "unclear", label: "Unclear" },
];

export function InputData1({ data = [] }) {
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
        <div>
          <FormSelect
            // label={`[Hello/Namaskar.My Name is Sourav Maji. I am calling from Dhruv Reserch. Our Field team has reached out to you regarding one of our surveys. This is a feedback call for the same, Can i have a couple of minutes of your time ?`}
            label={`नमस्कार सर / मैडम , हम मार्किट रिसर्च कंपनी इंडिया 360 से आए हैं। नवंबर 2024 को होने वाले झारखंड विधानसभा चुनाव को लेकर प्रदेश के अलग अलग क्षेत्र में जाकर ओपिनियन पोल सर्वे कर रहे हैं । यह सर्वे हम विभिन्न मीडिया चैनलों के लिए कर रहे हैं , और किसी भी सरकार या पार्टी के लिए नहीं किया जा रहा है। क्या मैं आने वाले चुनाव के मुख्य विषयों पर आपसे कुछ सवाल कर सकता / सकती हूँ ?`}
            name="disposition"
            options={dispositionOptions}
            value={formData.disposition}
            onChange={handleInputChange("disposition")}
            required
            className=" md:w-[720px] rounded-sm"
          />
        </div>
        <hr />
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {/* {data?.map((question, index) => {
              console.log("questions", question);
              let inputData;
              if (question?.type === "text") {
                inputData = (
                  <div>
                    <FormInput
                      label={question?.text["en"]}
                      name="uniqueId"
                      placeholder={``}
                      value={formData.uniqueId}
                      onChange={handleInputChange("uniqueId")}
                      required={question?.required}
                    />
                  </div>
                );
              }
              if (question?.type === "single_choice") {
                inputData = (
                  <div>
                    <FormSelect
                      label={question?.text["en"]}
                      name="disposition"
                      options={question?.options}
                      keys={["value", "text"]}
                      lang="en"
                      value={formData.disposition}
                      onChange={handleInputChange("disposition")}
                      className=" rounded-sm"
                      required={question?.required}
                    />
                  </div>
                );
              }
              if (question?.type === "multiple_choice") {
                inputData = (
                  <div>
                    <FormSelect
                      label={question?.text["en"]}
                      name="disposition"
                      options={question?.options}
                      keys={["value", "text"]}
                      lang="en"
                      value={formData.disposition}
                      onChange={handleInputChange("disposition")}
                      className=" rounded-sm"
                      required={question?.required}
                    />
                  </div>
                );
              }
              if (question?.type === "numeric") {
                inputData = (
                  <div>
                    <FormInput
                      label={question?.text["en"]}
                      name="uniqueId"
                      type="number"
                      placeholder={``}
                      value={formData.uniqueId}
                      onChange={handleInputChange("uniqueId")}
                      required={question?.required}
                    />
                  </div>
                );
              }
              if (question?.type === "rating") {
                inputData = (
                  <div>
                    <FormInput
                      label={question?.text["en"]}
                      name="uniqueId"
                      placeholder={`Select rating as number`}
                      value={formData.uniqueId}
                      onChange={handleInputChange("uniqueId")}
                      required={question?.required}
                    />
                  </div>
                );
              }
              return inputData;
            })} */}
            {/* <FormSelect
              name="disposition"
              options={dispositionOptions}
              value={formData.disposition}
              onChange={handleInputChange("disposition")}
              className=" rounded-sm"
            /> */}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div>
              <FormInput
                label="आपका नाम क्या है ? (First Name)"
                // label="What is your name? (First Name)"

                name="but"
                value={formData.fa}
                onChange={handleInputChange("fa")}
                required
                placeholder={`John Doe`}
              />
              <FormSelect
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
              <FormInput
                value={formData.fa}
                onChange={handleInputChange("fa")}
              />
            </div>
            <div>
              <FormInput
                label="विधानसभा चुने(AC_name)"
                // label="Select Assembly(AC_name)"
                name="assembly"
                value={formData.constituencyNumber}
                onChange={handleInputChange("constituencyNumber")}
                placeholder={`Jharkhand `}
                required
              />

              <FormSelect
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />

              <FormInput
                name="teamId"
                value={formData.teamId}
                onChange={handleInputChange("teamId")}
              />
            </div>
            <div>
              <FormInput
                // label="Vidhan Sabha"
                // name="vidhanSabha"
                label={`क्या आप <AC Name> विधानसभा के मतदाता हैं? - क्या आपके पास झारखंड का वोटर ID Card है?(voter_id)`}
                // label={`Do you? Are you a voter of the assembly?. Do you have a Bihar Voter Id Card?(voter_id)`}
                value={formData.vidhanSabha}
                onChange={handleInputChange("vidhanSabha")}
                placeholder={`
                yes`}
                required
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
                name="voterId"
                value={formData.voterId}
                onChange={handleInputChange("voterId")}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
