import { FormInput } from "@/components/ui/form-input";
import { FormSelect } from "@/components/ui/form-select";
import { useState } from "react";

const dispositionOptions = [
  { value: "valid", label: "Valid" },
  { value: "invalid", label: "Invalid" },
  { value: "unclear", label: "Unclear" },
];

export function InputData2() {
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
          {/* <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div>
              <FormInput
                label="Which of the following caste do you belong to?(caste)"
                name="uniqueId"
                placeholder={`kumhar`}
                value={formData.uniqueId}
                onChange={handleInputChange("uniqueId")}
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
            </div>
            <div>
              <FormSelect
                label={`In the coming questions, we will talk to you about political issues. All your answers will be kept completely confidential.(translation)`}
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
                required
              />
            </div>
            <div>
              <FormInput
                // label="Vidhan Sabha"
                // name="vidhanSabha"
                label={`Looking at your and family's daily life, what are the problems that you think should be or are issues in the upcoming assembly by elections?
                    Do NOT READ THE OPTIONS NOTE. Multiple Choice Questions [More than one option can be selected in the question](major_problems)`}
                required
                value={formData.vidhanSabha}
                onChange={handleInputChange("vidhanSabha")}
                placeholder={`
                Corruption,womens 
                safety,inflation`}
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
          </div> */}
        </div>
      </div>
      <div className="p-6 space-y-6 ">
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div>
              <FormInput
                label="रेस्पोंडेंट(Respondent) का लिंग भरें  (Do Not Ask) [Note:- इस सवाल को न पूछें।]  "
                // label="Enter gender of respondent"
                name="uniqueId"
                placeholder={`Female`}
                value={formData.uniqueId}
                onChange={handleInputChange("uniqueId")}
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
            </div>
            <div>
              <FormInput
                label={`अपना मोबाइल नंबर बताए  [Note : यदि रेस्पोंडेंट (Respondent) अपना नंबर नहीं देते हैं, तो स्पष्ट करें कि यह सिर्फ हमारे सर्वे के काम की पुष्टि के लिए है और आपका नंबर गोपनीय रखा जाएगा।]`}
                // label={`Provide your mobile number[Note:if the respondent does not provide their mobile number, please note that this is only to confirm our survey work and your number will be kept confidential]`}
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
                required
                placeholder={`98763456`}
              />
              <FormSelect
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
              <FormInput
                value={formData.vidhanSabha}
                onChange={handleInputChange("vidhanSabha")}
              />
            </div>
            <div>
              <FormInput
                label={`आपकी उम्र क्या है? (18 से अधिक उम्र के मतदाताओं की ही आयु भरें)(age)`}
                // label={`What is your age? (Enter age only if you are a voter above 18 years of age)(age)`}
                name="voterId"
                value={formData.voterId}
                onChange={handleInputChange("voterId")}
                required
                placeholder={`36-50`}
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
    </>
  );
}
