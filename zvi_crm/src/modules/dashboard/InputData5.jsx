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

export function InputData5() {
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="message-2" className="">
                MLAC_Respondent_Type*
              </Label>
              <Textarea
                placeholder="Somewhat aware Fully Politically Aware but Hesitant to Share Politically Aware but Won't Share information Communication issue."
                id="message-2"
                required
              />
            </div>
            <div>
              <FormInput
                label={`अगर आपको अपनी पार्टी से कोई नेता विधायक के रूप में चुनना हो तो आप किसे चुनेंगे?(vi_mla_choice_followup_for_koibhi)*`}
                // label={`If you have to choose any leader from the party you have chosen as MLA then whom will you choose?(vi_mla_choice_followup_for_koibhi)*`}
                name="disposition"
                placeholder="Anyone from Bharatiya Janata Party"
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
              <div className=" w-full gap-1.5">
                {" "}
                <FormInput
                  label={`यदि आपके द्वारा चुने गए नेता को अपनी पार्टी से टिकट नहीं मिलता है और वह चुनाव में खड़ा नहीं होता है तो विधानसभा क्षेत्र क्या होगा?(second_mla_choice)*`}
                  // label={`If the leader you chose dose not get a ticket from his party and does not stand in the election then assembly constituency?(second_mla_choice)*`}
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
            </div>
          </div>
        </div>
      </div> */}
      <div className="p-6 space-y-6 ">
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div>
              <FormInput
                label="नवंबर को होने वाले विधानसभा चुनाव में आप किसे वोट देंगे? DO NOT READ THE OPTIONS [Note:- ऑप्शंस को मत पढ़िए।](voting_intention_vs_party)*"
                // label="If assembly elections were held in Bihar today, which party would you vote for? DO NOTE READ THE OPTIONS[Note: Do not read the options.](voting)intention_vs_party)*"
                name="uniqueId"
                placeholder={`BJP`}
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

              <FormInput
                name="uniqueId"
                value={formData.uniqueId}
                onChange={handleInputChange("uniqueId")}
              />
            </div>
            <div>
              <Label htmlFor="message-2">VI_VS_Respondent_Type</Label>
              <Textarea
                placeholder="Somewhat aware Fully Politically Aware but Hesitant to Share Politically Aware but Won't Share information Communication issue."
                id="message-2"
                required
              />
            </div>
            <div>
              {/* <FormInput
                label={`5 अक्टूबर को होने वाले विधानसभा चुनाव में आप किसको वोट देंगे? DO NOT READ THE OPTIONS [Note:- ऑप्शंस को मत पढ़िए।](voting_intention_vs_alt_party*`}
                label={`As elections approach, if a strong candidate other than NDA alliance and Mahagathbandhan(MGB)/india alliance stands in your area/village. how likely are you to vote for them?(voting_intention_vs_alt_party_2*`}
                name="voterId"
                value={formData.voterId}
                onChange={handleInputChange("voterId")}
                required
                placeholder={`Very unlikely`}
              /> */}
              {/* <FormSelect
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
              /> */}
              <div>
                <FormInput
                  label={`5 अक्टूबर को होने वाले विधानसभा चुनाव में आप किसको वोट देंगे? DO NOT READ THE OPTIONS [Note:- ऑप्शंस को मत पढ़िए।](voting_intention_vs_alt_party*`}
                  // label={`If apart from NDA alliance and Mahagathbandhan(MGB)/India alliance, other parties like Prashant Kishor's Jan Suraj Party(JSP), Bahujan Samaj party(BSP), All India Majilis-e-ittehadul Muslimeen(AIMIM) etc. also field candidates from your assembly constituency, which party will you vote for? DO NOT READ THE OPTIONS [Note: Do not read the options.]
                  // (voting_intention_vs_alt_party)*`}
                  name="voterId"
                  value={formData.voterId}
                  onChange={handleInputChange("voterId")}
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
                  name="disposition"
                  options={dispositionOptions}
                  value={formData.disposition}
                  onChange={handleInputChange("disposition")}
                  className=" rounded-sm"
                />
              </div>
            </div>
            {/* <div>
              <FormInput
                label="As elections approach, if a strong candidate from your caste or community other than the NDA alliance and the Grand Alliance (MGB)/All india Alliance fields a candidate how likely ae you to vote for them?(voting_intention_vs_alt_party_3)*"
                name="uniqueId"
                placeholder={`Very Unlikely`}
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

              <FormInput
                name="uniqueId"
                value={formData.uniqueId}
                onChange={handleInputChange("uniqueId")}
              />
            </div>
            <div>
              <FormInput
                label="If apart from NDA alliance and Mahagathbandhan(MGB)/India alliance, other parties like Prashant Kishor's Jan Suraj Party(JSP), Bahujan Samaj party(BSP), All India Majilis-e-ittehadul Muslimeen(AIMIM) etc. also field candidates from your assembly constituency, then whom would you like to see as MLA in your assembly constituency?(voting_intention_vs_alt_candidate)*"
                name="uniqueId"
                placeholder={`Anyone from Bharatiya Janata Party`}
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

              <FormInput
                name="uniqueId"
                value={formData.uniqueId}
                onChange={handleInputChange("uniqueId")}
              />
            </div> */}
          </div>
        </div>
      </div>
    </>
  );
}
