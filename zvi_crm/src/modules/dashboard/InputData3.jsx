import { FormInput } from "@/components/ui/form-input";
import { FormSelect } from "@/components/ui/form-select";
import { useState } from "react";

const dispositionOptions = [
  { value: "valid", label: "Valid" },
  { value: "invalid", label: "Invalid" },
  { value: "unclear", label: "Unclear" },
];

export function InputData3() {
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
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div>
              <FormInput
                label="आप निम्न में से किस जाति के हैं?(caste)"
                // label="Which of the following caste do you belong to?(caste)"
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
            {/* <div>
              <FormSelect
                label={`आने वाले प्रश्नों में हम आपसे राजनीतिक मुद्दों पर बात करेंगे। आपके सभी उत्तर पूरी तरह गोपनीय रखे जाएंगे।(translation)`}
                // label={`In the coming questions, we will talk to you about political issues. All your answers will be kept completely confidential.(translation)`}
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
                required
              />
            </div> */}
            <div>
              <FormInput
                label="झारखंड में पिछले 10 सालों में 2 मुख्यमंत्री रहे हैं, आपके अनुसार कौन से मुख्यमंत्री का कार्यकाल झारखंड के लिए सबसे अच्छा रहा है?(party_led_development_state)"
                // label="In the last 30 years, Lalu Prasad Yadav, Jitan Ram Manjhi and Nitish Kumar have been the Chief Ministers of Bihar. Whose tenure has been the best for Bihar?(party_led_development_state)"
                name="uniqueId"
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
              <FormInput
                // label="Vidhan Sabha"
                // name="vidhanSabha"
                label={`आने वाले सवालो में आपसे राजनितिक मुद्दों में बात करेंगे। आपके सभी उत्तर पूर्णतः गोपनीय रहेंगे| आपके और आपके परिवार की कौनसी समस्याएं हैं जो आपके अनुसार 2024 विधानसभा चुनाव का मुद्दा होनी चाहिए? DO NOT READ THE OPTIONS [Note:- ऑप्शंस को मत पढ़िए।] NOTE:- Multiple Choice Questions [इस प्रश्न में एक से अधिक ऑप्शंस चुने जा सकते हैं](major_problems)`}
                // label={`Looking at your and family's daily life, what are the problems that you think should be or are issues in the upcoming assembly by elections?
                //     Do NOT READ THE OPTIONS NOTE. Multiple Choice Questions [More than one option can be selected in the question](major_problems)`}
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
          </div>
        </div>
      </div>
      {/* <div className="p-6 space-y-6 ">
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div>
              <FormInput
                label="Enter gender of respondent"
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
                label={`Provide your mobile number[Note:if the respondent does not provide their mobile number, please note that this is only to confirm our survey work and your number will be kept confidential]`}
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
                label={`What is your age? (Enter age only if you are a voter above 18 years of age)(age)`}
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
      </div> */}
    </>
  );
}
