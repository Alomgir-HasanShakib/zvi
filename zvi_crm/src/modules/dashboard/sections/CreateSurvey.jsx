import { useState } from "react";
import { FormInput } from "../../../components/ui/form-input";
import { FormSelect } from "../../../components/ui/form-select";

const dispositionOptions = [
  { value: "valid", label: "Valid" },
  { value: "invalid", label: "Invalid" },
  { value: "unclear", label: "Unclear" },
];

export function CreateSurvey() {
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
      <div className=" mb-4">
        <span className="text-xl text-gray-500">Create Survey</span>
      </div>
      <div className="p-6 space-y-6 bg-white rounded-lg shadow">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div>
            <FormSelect
              label="Dispositions"
              name="disposition"
              options={dispositionOptions}
              value={formData.disposition}
              onChange={handleInputChange("disposition")}
              required
              className=" w-64 md:w-96 rounded-sm mb-6 md:mb-0"
            />
          </div>
          {/* Audio player placeholder */}
          {/* <div className="bg-gray-100 rounded-lg p-4 w-96">
            <div className="text-center text-gray-600">0:00 / 3:28</div>
          </div>
          <div className="text-xl ">
            <p>Timer</p>
            00:00:01
          </div> */}
        </div>
        <hr />
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <FormInput
              label="Unique ID"
              name="uniqueId"
              placeholder={`fc45509RT0034`}
              value={formData.uniqueId}
              onChange={handleInputChange("uniqueId")}
              required
            />

            {/* <FormInput
              label="Collector Email ID"
              name="collectorEmail"
              value={formData.collectorEmail}
              placeholder="demo@gmail.com"
              onChange={handleInputChange("collectorEmail")}
              type="email"
              required
            />

            <FormInput
              label="but"
              name="but"
              value={formData.fa}
              onChange={handleInputChange("fa")}
              placeholder={`7654321`}
              required
            />

            <FormInput
              label="Select Assembly"
              name="assembly"
              value={formData.constituencyNumber}
              onChange={handleInputChange("constituencyNumber")}
              placeholder={`345`}
              required
            />

            <FormInput
              label="Duration"
              name="duration"
              value={formData.duration}
              onChange={handleInputChange("duration")}
              placeholder={`4.32`}
              required
            />

            <FormInput
              label="Team ID"
              name="teamId"
              value={formData.teamId}
              onChange={handleInputChange("teamId")}
              placeholder={`BS-457`}
              required
            />

            <FormInput
              // label="Vidhan Sabha"
              // name="vidhanSabha"
              label={`Legislative Assembly`}
              value={formData.vidhanSabha}
              onChange={handleInputChange("vidhanSabha")}
              placeholder={`
                West Bengal`}
              required
            />

            <FormInput
              label="Voter ID"
              name="voterId"
              value={formData.voterId}
              onChange={handleInputChange("voterId")}
              placeholder={`Yes`}
              required
            /> */}
          </div>
        </div>

        <Questions />
      </div>
    </>
  );
}

function Questions() {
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
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <div>
          <FormInput
            label={`Question Title`}
            value={formData.vidhanSabha}
            onChange={handleInputChange("vidhanSabha")}
            placeholder={`West Bengal`}
            required
            className={"w-full"}
          />
        </div>
        <div>
          {/* <FormInput
                        label={`Question Title`}
                        value={formData.vidhanSabha}
                        onChange={handleInputChange("vidhanSabha")}
                        placeholder={`West Bengal`}
                        required
                        className={'w-full'}
                    /> */}
          <FormSelect
            label="Question Type"
            name="type"
            options={dispositionOptions}
            value={formData.disposition}
            onChange={handleInputChange("disposition")}
            required
            className="w-full rounded-sm mb-6 md:mb-0"
          />
        </div>
        {/* <FormSelect
                        label="Question Type"
                        name="type"
                        options={dispositionOptions}
                        value={formData.disposition}
                        onChange={handleInputChange("disposition")}
                        required
                        className="w-full rounded-sm mb-6 md:mb-0"
                    /> */}
        {/* <FormSelect
                        label="Dispositions"
                        name="disposition"
                        options={dispositionOptions}
                        value={formData.disposition}
                        onChange={handleInputChange("disposition")}
                        required
                        className=" w-64 md:w-96 rounded-sm mb-6 md:mb-0"
                    /> */}
      </div>
    </>
  );
}
