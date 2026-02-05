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

export function InputData4() {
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* <div>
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
            </div> */}
            <div>
              <FormInput
                label={`अब हम आने वाले सवाल में मुख्यमंत्री पद के दावेदारों के बारे में बात करेंगे | यदि आज विधानसभा चुनाव होते हैं तो आप किसे मुख्यमंत्री के रूप में देखना चाहेंगे? DO NOT READ THE OPTIONS [Note:- ऑप्शंस को मत पढ़िए।](cm_choice)`}
                // label={`If assembly elections are held today, who would you like to see as the Chief Minister? DO NOT READ THE OPTIONS[Note: Do not read the options.](cm_choice)`}
                name="disposition"
                placeholder="Any leader from BJP"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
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
              <div className="grid w-full gap-1.5">
                <Label htmlFor="message-2">CM_Choice_Respondent_Type*</Label>
                <Textarea
                  placeholder="Somewhat aware Fully Politically Aware but Hesitant to Share Politically Aware but Won't Share information Communication issue."
                  id="message-2"
                  required
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="p-6 space-y-6 ">
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <FormInput
                label="झारखंड में 2024 के विधानसभा चुनाव के बाद में क्या आप राज्य सरकार में बदलाव देखना चाहते हैं या नहीं?(state_govt_change)*"
                // label="Do you want to see the same government in Bihar again or do you want to change the government?(state_govt_change)*"
                name="uniqueId"
                placeholder={`No`}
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
                label={`झारखंड  में 2024 के विधानसभा चुनाव के बाद आप राज्य में किस पार्टी की सरकार देखना चाहते हैं?(state_govt_change_party)*`}
                // label={`After the 2025 assembly elections in Bihar, which  party's government do you want to see in the state?(state_govt_change_party)*`}
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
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
                value={formData.vidhanSabha}
                onChange={handleInputChange("vidhanSabha")}
              />
            </div>
            {/* <div>
              <FormInput
                label={`आप अपने विधानसभा क्षेत्र में किसे विधायक देखना चाहते हैं?(mla_choice)*`}
                name="voterId"
                value={formData.voterId}
                onChange={handleInputChange("voterId")}
                required
                placeholder={`Anyone from Bharatiya Janata Party`}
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
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
            </div> */}
          </div>
        </div>
      </div>
    </>
  );
}
