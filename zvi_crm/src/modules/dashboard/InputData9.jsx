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

export function InputData9() {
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
                label={`देश की वर्तमान भाजपा (BJP) की नेतृत्व वाली केन्द्र सरकार के काम काज से आप कितने संतुष्ट या असंतुष्ट हैं?  Read All The Options [Note:- सभी ऑप्शंस को ध्यान से पढ़े](central_govt_satisfaction)*`}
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
                label={`देश के वर्तमान प्रधानमंत्री श्री नरेंद्र मोदी के अभी तक के कामकाज से आप कितने संतुष्ट या असंतुष्ट हैं? Read All The Options [Note:- सभी ऑप्शंस को ध्यान से पढ़े](pm_satisfaction)*`}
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
                placeholder={`different langues`}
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
                label={`राज्य में झारखंड मुक्ति मोर्चा (JMM) की सरकार के काम काज से आप कितने संतुष्ट या असंतुष्ट हैं? Read All The Options [Note:- सभी ऑप्शंस को ध्यान से पढ़े](state-govt_satisfaction)*`}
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
                placeholder={`different langues`}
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
          </div>
        </div>
      </div>
      <div className="p-6 space-y-6 ">
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div>
              <FormInput
                label="अब आने वाले सवालों मेँ आपसे विभिन्न सरकारों के कामकाज पर आपकी राय लूंगा | राज्य के वर्तमान मुख्यमंत्री श्री हेमन्त सोरेन के अभी तक के कामकाज से आप कितने संतुष्ट या असंतुष्ट हैं? Read All The Options [Note:- सभी ऑप्शंस को ध्यान से पढ़े](cm_satisfaction)*"
                name="uniqueId"
                value={formData.uniqueId}
                onChange={handleInputChange("uniqueId")}
              />

              <FormInput
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
                placeholder="different language"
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
                label={`क्योंकि आपको याद नहीं है कि आपने किस पार्टी को वोट दिया था, आपके हिसाब से आपने किस पार्टी को वोट दिया होगा (आपके घरवालों ने, आस पास वालों ने जिस पार्टी को वोट दिया हो)?(ls_past_cant_remember_followup)*`}
                name="voterId"
                value={formData.voterId}
                onChange={handleInputChange("voterId")}
              />
              <FormInput
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
                placeholder={`different language`}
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
            </div>
            <div>
              <FormInput
                label={`क्योंकि आपको याद नहीं है कि आपने किस पार्टी को वोट दिया था, आपके हिसाब से आपने किस पार्टी को वोट दिया होगा (आपके घरवालों ने, आस पास वालों ने जिस पार्टी को वोट दिया हो)?(vs_past_cant_remember_followup)*`}
                name="voterId"
                value={formData.voterId}
                onChange={handleInputChange("voterId")}
              />
              <FormInput
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
                placeholder={`different language`}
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
            </div>
          </div>
        </div>
      </div>
      <div className="p-6 space-y-6 ">
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div>
              <FormInput
                label="आप जिस पार्टी को वोट दे रहे हैं, उसे वोट देने का आपका फैसला पक्का है या किसी कारण से चुनाव आते आते बदल भी सकता हैं? Read All The Options [Note:- सभी ऑप्शंस को ध्यान से पढ़े] (voting_intention_confirmation)*"
                name="uniqueId"
                value={formData.uniqueId}
                onChange={handleInputChange("uniqueId")}
                placeholder="different language"
              />

              <FormInput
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
                label={`अगर विधानसभा चुनाव आते-आते आपका मन बदल जाता है और आपको किसी नेता को विधायक के लिए चुनना हो तो आप किसे चुनेंगे? DO NOT READ THE OPTIONS [Note:- ऑप्शंस को मत पढ़िए।](voting_intention_vs_alt_party_later)*`}
                name="voterId"
                value={formData.voterId}
                onChange={handleInputChange("voterId")}
                placeholder={`different language`}
              />
              <FormInput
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
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
            </div>
            <div>
              <FormInput
                label={`कृपया कन्फर्म/स्पष्ट किजिये, आप विधायक के रूप में किसे देखना चाहते हैं ?(candidate_confirmation_party_vs)*`}
                name="voterId"
                value={formData.voterId}
                onChange={handleInputChange("voterId")}
                placeholder={`different language`}
              />
              <FormInput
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
              <FormInput
                label="अगर विधान सभा चुनाव आते आते आपका मन बदल गया और आप किसी पार्टी को वोट देते हैं तो वह कौनसी पार्टी हो सकती है? DO NOT READ THE OPTIONS [Note:- ऑप्शंस को मत पढ़िए।](voting_intention_vs_party_later)*"
                name="uniqueId"
                value={formData.uniqueId}
                onChange={handleInputChange("uniqueId")}
                placeholder="different language"
              />

              <FormInput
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
                label={`नवंबर को होने वाले विधानसभा चुनाव में आप किसे वोट देंगे? DO NOT READ THE OPTIONS [Note:- ऑप्शंस को मत पढ़िए।](voting_intention_vs_party)*`}
                name="voterId"
                value={formData.voterId}
                onChange={handleInputChange("voterId")}
                placeholder={`different language`}
              />
              <FormInput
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
                name="disposition"
                options={dispositionOptions}
                value={formData.disposition}
                onChange={handleInputChange("disposition")}
                className=" rounded-sm"
              />
            </div>
            <div>
              <FormInput
                label={`2024 विधान सभा चुनाव के बाद आप किस पार्टी की सरकार देखना चाहते हैं? DO NOT READ THE OPTIONS [Note:- ऑप्शंस को मत पढ़िए।](winner_perception_state)*`}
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
