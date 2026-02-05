import { handleApiError, surveyService } from "@/axios/axios";
import LocalStorageService from "@/utils/localStorage";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FormInput } from "../../../components/ui/form-input";
import { FormSelect } from "../../../components/ui/form-select";
import { SurveyForm } from "@/components/SurveyForm";
import surveysData from "../../../json-data/Lareina Keith.json";
import { CustomAudioPlayer } from "@/components/CustomAudioPlayer";
import TimeCounter from "@/components/TimeCounter";

const dispositionOptions = [
  { value: "audio_not_available", label: "Audio Not Available" },
  {
    value: "audio_downloadable_playable",
    label: "Audio Downloadable & Playable",
  },
  { value: "audio_language_barrier", label: "Audio Language Barrier" },
  {
    value: "audio_not_downloadable_playable",
    label: "Audio Not Downloadable but Playable",
  },
  {
    value: "audio_downloadable_playable_partially",
    label: "Audio Partially Downloadable & Playable",
  },
  {
    value: "audio_downloadable_not_playable",
    label: "Audio Downloadable but Not Playable",
  },
  {
    value: "audio_not_downloadable_not_playable",
    label: "Audio Not Downloadable & Not Playable",
  },
];

export function DataProcess() {
  const [formData, setFormData] = useState({
    uniqueId: "",
    collectorEmail: "",
    fa: "",
    constituencyNumber: "",
    duration: "",
    teamId: "",
    vidhanSabha: "",
    voterId: "",
  });
  const [responses, setResponses] = useState({
    introduction: "",
    ac_name_validation: "",
    ac_name_actual: "",

    voter_id_question_validation: "",
    voter_id_validation: "",
    voter_id_validation_1: "",
    voter_id_actual: "",

    full_name_validation: "",
    full_name_actual: "",

    gender_validation: "",
    gender_actual: "",

    phone_number_validation: "",
    phone_number_actual: "",

    age_validation: "",
    age_actual: "",

    caste_validation: "",
    caste_actual: "",

    major_problems_validation: "",
    major_problems_actual: "",

    party_led_development_state_question_validation: "",
    party_led_development_state_validation: "",
    party_led_development_state_validation_1: "",
    party_led_development_state_validation_2: "",
    party_led_development_state_actual: "",

    state_govt_change_question_validation: "",
    state_govt_change_validation: "",
    state_govt_change_validation_1: "",
    state_govt_change_validation_2: "",
    state_govt_change_actual: "",

    state_govt_change_party_question_validation: "",
    state_govt_change_party_validation: "",
    state_govt_change_party_validation_1: "",
    state_govt_change_party_validation_2: "",
    state_govt_change_party_actual: "",

    winner_perception_state_question_validation: "",
    winner_perception_state_validation: "",
    winner_perception_state_actual: "",

    vs_vote_now_question_validation: "",
    vs_vote_now_validation: "",
    vs_vote_now_actual: "",

    candidate_confirmation_party_vs_question_validation: "",
    candidate_confirmation_party_vs_validation: "",
    candidate_confirmation_party_vs_actual: "",

    voting_intention_vs_alt_party_question_validation: "",
    voting_intention_vs_alt_party_validation: "",
    voting_intention_vs_alt_party_actual: "",

    voting_intention_confirmation_question_validation: "",
    voting_intention_confirmation_validation: "",
    voting_intention_confirmation_actual: "",

    vs_past_candidate_question_validation: "",
    vs_past_candidate_validation: "",
    vs_past_candidate_actual: "",

    vs_past_party_question_validation: "",
    vs_past_party_validation: "",
    vs_past_party_actual: "",

    ls_past_candidate_question_validation: "",
    ls_past_candidate_validation: "",
    ls_past_candidate_actual: "",

    ls_past_party_question_validation: "",
    ls_past_party_validation: "",
    ls_past_party_actual: "",

    cm_satisfaction_validation: "",
    cm_satisfaction_actual: "",

    state_govt_satisfaction_validation: "",
    state_govt_satisfaction_actual: "",

    pm_satisfaction_validation: "",
    pm_satisfaction_actual: "",

    central_govt_satisfaction_validation: "",
    central_govt_satisfaction_actual: "",

    cm_choice_question_validation: "",
    cm_choice_validation: "",
    cm_choice_validation_1: "",
    cm_choice_validation_2: "",
    cm_choice_actual: "",

    voting_intention_ls_party_question_validation: "",
    voting_intention_ls_party_validation: "",
    voting_intention_ls_party_actual: "",
    remarks: "",
  });

  const [inputData, setInputData] = useState({});
  const [nowPlaying, setNowPlaying] = useState(false);

  // const [disposition, setDisposition] = useState({
  //   disposition: "",
  // });
  const { id } = useParams();
  const [time, setTime] = useState(0);
  const [isActive, setIsActive] = useState(true); // Timer active state
  // const [isShow, setIsShow] = useState(true);
  const userData = LocalStorageService.getUser();
  const [surveyData, setSurveyData] = useState({});
  const [inputsData, setInputsData] = useState([]);
  const [isShow, setIsShow] = useState(true);
  const [buttonDisable, setButtonDisable] = useState(true);
  const [disposition, setDisposition] = useState({ disposition: "" });
  const [currentTime, setCurrentTime] = useState(0);
  const [savedTime, setSavedTime] = useState(null);
  const [auditDuration, setAuditDuration] = useState(0);

  useEffect(() => {
    const getSurveys = async () => {
      try {
        const response = await surveyService.getInputsData(id);
        if (response?.success) {
          // setSurveyData(response?.data);
          setInputsData(response?.data);
        }
      } catch (error) {
        handleApiError(error);
      }
    };
    if (userData) {
      getSurveys();
    }
  }, []);

  const resetResponseData = () => {
    setResponses((prev) => {
      const newResponses = {};
      Object.keys(prev).forEach((key) => {
        newResponses[key] = "";
      });
      return newResponses;
    });
  };

  const handleInputChange = (field) => (value) => {
    setDisposition((prev) => ({ ...prev, [field]: value }));

    if (
      value === "audio_downloadable_playable_partially" ||
      value === "audio_downloadable_playable"
    ) {
      setIsShow(false);
    } else {
      setIsShow(true);
      resetResponseData();
    }
  };
  // console.log("is", disposition);
  const handleSave = () => {
    setIsActive(false); // Stop the timer
    // alert(`Total time spent: ${formatTime(time)}`); // Display the elapsed time
    // Add your save logic here
  };

  return (
    <>
      <div className="mb-4">
        <span className="text-gray-500">Data Process</span>
      </div>
      <div className="p-6 space-y-6 bg-white rounded-lg shadow">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div>
            <FormSelect
              label="Dispositions"
              name="disposition"
              options={dispositionOptions}
              value={disposition.disposition}
              onChange={handleInputChange("disposition")}
              required
              className="w-64 md:w-96 rounded-sm mb-6 md:mb-0"
            />
          </div>
          <div className="bg-gray-100 rounded-lg w-96">
            <CustomAudioPlayer
              src={inputsData.audio_link}
              setNowPlaying={setNowPlaying}
            />
          </div>
          <TimeCounter
            disposition={disposition}
            setAuditDuration={setAuditDuration}
            nowPlaying={nowPlaying}
          />
        </div>
        <hr className="border-b border-t-0 border-gray-400" />
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <FormInput
              label="Unique ID"
              value={inputsData.submission_id}
              required
              readonly
              disabled
            />
            <FormInput
              label="Collector Email ID"
              name="collectorEmail"
              value={inputsData.collector_emailid}
              type="email"
              required
              readonly
              disabled
            />
            <FormInput
              label="FA"
              name="FA"
              value={inputsData.fa}
              required
              readonly
              disabled
            />
            <FormInput
              label="AC Num"
              name="assembly"
              value={inputsData.ac_num}
              required
              readonly
              disabled
            />
            <FormInput
              label="Duration"
              name="duration"
              value={inputsData.duration}
              required
              readonly
              disabled
            />
            <FormInput
              label="Team ID"
              name="teamId"
              value={inputsData.tl_id}
              required
              readonly
              disabled
            />
            <FormInput
              label="AC Name"
              value={inputsData.ac_name}
              required
              readonly
              disabled
            />
            <FormInput
              label="Voter ID"
              name="voterId"
              value={inputsData.voter_id}
              required
              readonly
              disabled
            />
          </div>
        </div>
        <hr className="border-b border-t-0 border-gray-400" />

        <SurveyForm
          inputData={inputsData}
          disposition={disposition}
          isShow={isShow}
          responses={responses}
          setResponses={setResponses}
          resetResponseData={resetResponseData}
          questions={surveysData["Column Mapping"]}
          auditDuration={auditDuration}
        />
      </div>
    </>
  );
}
