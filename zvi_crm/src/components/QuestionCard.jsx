import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { removeLeadingSpace } from "@/utils/func";
import { useState } from "react";
import { SelectOption } from "./SelectOption";

export function QuestionCard({
  question,
  isShow,
  isFraud, // this
  index,
  responses,
  onSelectChange,
  onInputChange,
  setResponses,
  inputData = {},
}) {
  const [isMismatched, setIsMismatched] = useState(true);
  const [isAskedRight, setIsAskedRight] = useState(true);
  const [isLastSelected, setIsLastSelected] = useState(false);
  const [prompting, setPrompting] = useState(true);
  const [afterPrompting, setAfterPrompting] = useState(true);
  const [isPartyLed, setIsPartyLed] = useState(true);
  const [isVoterIdValidation2Open, setIsVoterIdValidation2Open] =
    useState(true);

  //   console.log(inputData);
  //   Respondent answer without Prompting
  //   Respondent answer after Prompting

  const fraudLists = [
    "Response Style",
    "Inconsistent Gender in Interview",
    "Respondents age is not matching with his voice",
    "Repeated/Similar Voice of Respondents",
    "Group Interview",
    "Sound",
    "Mimicry",
    "Audio Inconsistency",
  ];
  const withOutActualLists = [
    "Response Style",
    "Mimicry",
    "Audio Inconsistency",
    "Inconsistent Gender in Interview",
    "Respondent's Age Not Matching Voice",
    "Repeated/Similar Voice of Respondents",
    "Rapid/Frequent Responses Without Interruption (Non Political & Political questions Both)",
    "Group Interview",
    "Sound",
    "rapid_questionning",
    "convincing_skills",
    "Audio Mute",
    "Number of Speakers",
    "Candidate Managed Fraud",
    "Compromise_party",
    "Actual voting intention",
    "Question Sequence",
    "এতিয়ালৈকে আমি আপোনাৰ লগত ব্যক্তিগত তথ্যৰ বিষয়ে কথা পাতিছো। আগন্তুক কিছুমান প্ৰশ্নত আমি নিৰ্বাচন সম্পৰ্কীয় বিষয়, ৰাজনৈতিক দল আৰু নেতাৰ বিষয়ে আলোচনা কৰিম। আপোনাৰ সকলো উত্তৰ সম্পূৰ্ণ গোপনীয় হৈ থাকিবI [Till now we have talked to you about personal information. In some of the upcoming questions, we will talk about election related issues, political parties and leaders. All your answers will remain completely confidential.] (transistion)",
  ];
  const splCase1 = ["transistion"];
  const genderOptions = ["Male", "Female", "Others"];
  const casteOptions = [
    "Marwari/Baniya_মাৰোৱাৰী/বানিয়া",
    "Brahmin_ব্ৰাহ্মণ",
    "Kalita_কলিতা",
    "Kayastha_কায়স্থ",
    "Hal Keot_হাল কেওট",
    "Other Gen_অন্যান্য সাধাৰণ",
    "Punjabi/Khatri_পাঞ্জাৱী/খাত্ৰী",
    "Nepali_Brahmin_নেপালী ব্ৰাহ্মণ",
    "Teli Paul_তেলি পল",
    "Ahom_আহোম",
    "Baria_বাৰিয়া",
    "Barjubi_বৰজুবি",
    "Baroi_বাৰৈ",
    "Chutiya_চুতিয়া",
    "Dey_দেই",
    "Ganak_গণক",
    "Ghosh/Gop_ঘোষ/গোপ",
    "Gowala_Tea Tribe_গোৱালা_চাহ জনজাতি",
    "Koch_কোচ",
    "Koch-Rajbongshi_কোচ-ৰাজবংশী",
    "Kumhar_কুমহাৰ",
    "Kupadhar_কুপাধৰ",
    "Kushiari_কুশিয়াৰী",
    "Mahisya Das_মহিষ্য দাস",
    "Bishnupriya Manipuri_বিষ্ণুপ্ৰিয়া মণিপুৰী",
    "Meitei Manipuri_মেইটেই মণিপুৰী",
    "Maria_মাৰিয়া",
    "Matak_মটক",
    "Moran_মৰাণ",
    "Mukhi_মুখী",
    "Napit_নাপিট",
    "Nath_নাথ",
    "Nepali_নেপালী",
    "Other OBC_অন্যান্য অবিচি",
    "Parh_পৰহ",
    "Rudra Paul_ৰুদ্ৰ পল",
    "Saloi_চালোই",
    "Sudra Das_সুদ্ৰ দাস",
    "Sut/Soot_চুত/সূত",
    "Ahirgoala_Tea Tribe_আহিৰগোৱালা_চাহ জনজাতি",
    "Arya Mala_Tea Tribe_আৰ্য মালা_চাহ জনজাতি",
    "Asur_Tea Tribe_আছুৰ_চাহ জনজাতি",
    "Baiga_Tea Tribe_বাইগা_চাহ জনজাতি",
    "Baijara_Tea Tribe_বাইজাৰা_চাহ জনজাতি",
    "Barhai_Tea Tribe_বৰহাই_চাহ জনজাতি",
    "Basor_Tea Tribe_বেচোৰ_চাহ জনজাতি",
    "Basphor_Tea Tribe_বাচফৰ_চাহ জনজাতি",
    "Bauri_Tea Tribe_বাউৰী_চাহ জনজাতি",
    "Beddi_Tea Tribe_বেড্ডি_চাহ জনজাতি",
    "Bedia_Tea Tribe_বেদিয়া_চাহ জনজাতি",
    "Beldar_Tea Tribe_বেলদাৰ_চাহ জনজাতি",
    "Bharaik_Tea Tribe_ভৰাইক_চাহ জনজাতি",
    "Bhatta_Tea Tribe_ভট্টা_চাহ জনজাতি",
    "Bhil_Tea Tribe_ভিল_চাহ জনজাতি",
    "Bhokta_Tea Tribe_ভোকতা_চাহ জনজাতি",
    "Bhumij_Tea Tribe_ভূমিজ_চাহ জনজাতি",
    "Bhuyan_Tea Tribe_ভূঞা_চাহ জনজাতি",
    "Binjia_Tea Tribe_বিনজিয়া_চাহ জনজাতি",
    "Birhar_Tea Tribe_বিৰহাৰ_চাহ জনজাতি",
    "Birjia_Tea Tribe_বিৰজিয়া_চাহ জনজাতি",
    "Bondo_Tea Tribe_বণ্ডো_চাহ জনজাতি",
    "Bowri_Tea Tribe_বৌৰী_চাহ জনজাতি",
    "Chamar_Tea Tribe_চামাৰ_চাহ জনজাতি",
    "Chere_Tea Tribe_চেৰে_চাহ জনজাতি",
    "Chick Banik_Tea Tribe_চিক বানিক_চাহ জনজাতি",
    "Chowdhari_Tea Tribe_চৌধুৰী_চাহ জনজাতি",
    "Dandari_Tea Tribe_দাণ্ডাৰী_চাহ জনজাতি",
    "Dandasi_Tea Tribe_দণ্ডসী_চাহ জনজাতি",
    "Dhanwar_Tea Tribe_ধনৱাৰ_চাহ জনজাতি",
    "Dusad_Tea Tribe_দুচাদ_চাহ জনজাতি",
    "Ganda_Tea Tribe_গাণ্ডা_চাহ জনজাতি",
    "Ghansi_Tea Tribe_ঘানচি_চাহ জনজাতি",
    "Ghatowar_Tea Tribe_ঘাটোৱাৰ_চাহ জনজাতি",
    "Gond_Tea Tribe_গণ্ড_চাহ জনজাতি",
    "Gonda_Tea Tribe_গোণ্ডা_চাহ জনজাতি",
    "Gorait_Tea Tribe_গোৰাইট_চাহ জনজাতি",
    "Hari_Tea Tribe_হৰি_চাহ জনজাতি",
    "Holra_Tea Tribe_হোলৰা_চাহ জনজাতি",
    "Jolha_Tea Tribe_জোলহা_চাহ জনজাতি",
    "Kalahandi_Tea Tribe_কালাহাণ্ডি_চাহ জনজাতি",
    "Kalihandi_Tea Tribe_কালিহান্দি_চাহ জনজাতি",
    "Karmali_Tea Tribe_কাৰমালি_চাহ জনজাতি",
    "Kashan_Tea Tribe_কাশান_চাহ জনজাতি",
    "Kawar_Tea Tribe_কাৱাৰ_চাহ জনজাতি",
    "Keot_Tea Tribe_কেওট_চাহ জনজাতি",
    "Kharia_Tea Tribe_খাৰিয়া_চাহ জনজাতি",
    "Kherwar_Tea Tribe_খেৰৱাৰ_চাহ জনজাতি",
    "Khodal_Tea Tribe_খোদাল_চাহ জনজাতি",
    "Khond_Tea Tribe_খণ্ড_চাহ জনজাতি",
    "Khonyor_Tea Tribe_খোনিয়ৰ_চাহ জনজাতি",
    "Kohor_Tea Tribe_কোহোৰ_চাহ জনজাতি",
    "Koiri_Tea Tribe_কোইৰি_চাহ জনজাতি",
    "Kol_Tea Tribe_কোল_চাহ জনজাতি",
    "Kondpan_Tea Tribe_কোণ্ডপান_চাহ জনজাতি",
    "Kormakar_Tea Tribe_কোৰ্মাকাৰ_চাহ জনজাতি",
    "Korwa_Tea Tribe_কোৰৱা_চাহ জনজাতি",
    "Kotwal_Tea Tribe_কোতৱাল_চাহ জনজাতি",
    "Koya_Tea Tribe_কোৱা_চাহ জনজাতি",
    "Kumhar_Tea Tribe_কুমহাৰ_চাহ জনজাতি",
    "Kurmi_Tea Tribe_কুৰ্মী_চাহ জনজাতি",
    "Lahar_Tea Tribe_লাহাৰ_চাহ জনজাতি",
    "Lodha_Tea Tribe_লোধা_চাহ জনজাতি",
    "Lodhi_Tea Tribe_লোধি_চাহ জনজাতি",
    "Madari_Tea Tribe_মাদাৰী_চাহ জনজাতি",
    "Mahato/Tharu_Tea Tribe_মহাটো/থাৰু_চাহ জনজাতি",
    "Mahli_Tea Tribe_মাহলি_চাহ জনজাতি",
    "Majwar_Tea Tribe_মাজৱাৰ_চাহ জনজাতি",
    "Malpatharia_Tea Tribe_মালপাথাৰিয়া_চাহ জনজাতি",
    "Manki_Tea Tribe_মানকি_চাহ জনজাতি",
    "Mirdhar_Tea Tribe_মিৰধৰ_চাহ জনজাতি",
    "Modi_Tea Tribe_মোডী_চাহ জনজাতি",
    "Mohali_Tea Tribe_মোহালি_চাহ জনজাতি",
    "Munda_Tea Tribe_মুণ্ডা_চাহ জনজাতি",
    "Nagasia_Tea Tribe_নাগাচিয়া_চাহ জনজাতি",
    "Nagbansi_Tea Tribe_নাগবনচী_চাহ জনজাতি",
    "Nath_Tea Tribe_নাথ_চাহ জনজাতি",
    "Nonia, Nunia_Tea Tribe_ননিয়া, নুনিয়া_চাহ জনজাতি",
    "Oraon_Tea Tribe_ওৰাওন_চাহ জনজাতি",
    "Other_Tea Tribe_অন্যান্য_চাহ জনজাতি",
    "Paidi_Tea Tribe_পেইডি_চাহ জনজাতি",
    "Pan_Tea Tribe_পান_চাহ জনজাতি",
    "Panika_Tea Tribe_পানীকা_চাহ জনজাতি",
    "Parja_Tea Tribe_পৰজা_চাহ জনজাতি",
    "Pasi_Tea Tribe_পাচি_চাহ জনজাতি",
    "Patratanti_Tea Tribe_পাত্ৰতান্তি_চাহ জনজাতি",
    "Pradhan_Tea Tribe_প্ৰধান_চাহ জনজাতি",
    "Rajwar_Tea Tribe_ৰাজৱাৰ_চাহ জনজাতি",
    "Sahora_Tea Tribe_চাহোৰা_চাহ জনজাতি",
    "Santhal, Santal_Tea Tribe_সন্থাল, সন্টাল_চাহ জনজাতি",
    "Sarvera_Tea Tribe_চাৰ্ভেৰা_চাহ জনজাতি",
    "Tanti_Tea Tribe_তাঁতী_চাহ জনজাতি",
    "Tantubai_Tea Tribe_তন্টুবাই_চাহ জনজাতি",
    "Tassa_Tea Tribe_টাচা_চাহ জনজাতি",
    "Telenga_Tea Tribe_তেলেঙ্গা_চাহ জনজাতি",
    "Teli_Tea Tribe_তেলি_চাহ জনজাতি",
    "Turi_Tea Tribe_তুৰি_চাহ জনজাতি",
    "Bansphor_বানচফৰ",
    "Baishya_বৈশ্য",
    "Bhangi_ভাংগী",
    "Bhuinmali, Mali_ভূইমালি, মালি",
    "Brittial Bania_ব্ৰিটল বনিয়া",
    "Dholi/Dugla_ধোলি/দুগ্লা",
    "Dhobi/Dhopi_ধোবি/ধোপী",
    "Hira_হীৰা",
    "Jaliya Kaibartta_জালিয়া কাইবৰ্ট",
    "Jal Keot_জল কেওট",
    "Mallah_মাল্লাহ",
    "Kapali_কপালি",
    "Lalbegi_লালবেগী",
    "Mahara_মহাৰা",
    "Mehtar_মেহতাৰ",
    "Muchi_মুচি",
    "Namasudra_নমসুদ্ৰ",
    "Other SC_অন্যান্য অনুসূচীত জাতি",
    "Patni_পাটনি",
    "Rishi_ঋষি",
    "Sutradhar_সূত্ৰধাৰ",
    "Jhalo Malo_ঝালো মালো",
    "Sarania Kachari_চৰনিয়া কচাৰী",
    "Boro_বড়ো",
    "Borokachari_বড়োকাচাৰী",
    "Cachari Barman_কাচাৰী বৰ্মন",
    "Chakma_চাকমা",
    "Deori_দেউৰী",
    "Dimasa_ডিমাচা",
    "Garo_গাৰো",
    "Hajong_হাজং",
    "Hmar_মাৰ",
    "Kachari_কচাৰী",
    "Karbi_কাৰ্বি",
    "Khasi_খাচী",
    "Tangsa_টাংচা",
    "Khampti_খাম্প্তি",
    "Nocte_নকটে",
    "Jaintia_জৈন্টিয়া",
    "Kuki_কুকি",
    "Lakher_লাখেৰ",
    "Lalung_লালুং",
    "Madahi_মাদাহি",
    "Man_মান",
    "Mech_মেচ",
    "Mising_মিছিং",
    "Mizo/Lushai_মিজো/লুছাই",
    "Naga_নাগা",
    "Other ST_অন্যান্য অনুসূচীত জনজাতি",
    "Rabha_ৰাভা",
    "Singhpho_সিংফো",
    "Sonowal Kachari_সোণোৱাল কচাৰী",
    "Tiwa_তিৱা",
  ];
  const ageOptions = Array.from({ length: 100 - 18 + 1 }, (_, i) => i + 18);

  const onSelectChangeExceptional = (a, b, c, d) => {
    onSelectChange(a, b, c, d);
    if (c === "Column15") {
      // setIsPartyLed(!(b?.toLowerCase()?.includes("prompting")));
      setIsMismatched(false);
    }
  };

  const onSelectedBotDataChange = (a, b, c, d) => {
    if (splCase1.includes(a)) onSelectedChange(a, b, c, d);
    else onSelectChange(a, b, c);
  };

  //   console.log("ageOptions", ageOptions);
  const onSelectedChange = (a, b, c, d) => {
    if (
      d === "question" &&
      removeLeadingSpace(b) === "Not Audible - Agent did not ask the question"
    ) {
      setIsAskedRight(true);
      setResponses((prev) => ({
        ...prev,
        [`${question.Column2}_validation`]: "",
        [`${question.Column2}_validation_1`]: "",
        [`${question.Column2}_validation_2`]: "",
        [`${question.Column2}_actual`]: "",
        // [`${question.Column2}_question_validation`]: b,
        [a]: b,
      }));
      // onSelectChange(a, b, c);
    } else {
      setIsAskedRight(false);
      onSelectChange(a, b, c);
      // onSelectChange(a, b, c);
    }

    if (b !== "Asked Right" && d === "answer") {
      setIsVoterIdValidation2Open(false);
    } else {
      setResponses((prev) => ({
        ...prev,
        // [`${question.Column2}_question_validation`]: "",
        [`${question.Column2}_input`]: "",
        [`${question.Column2}_actual`]: "",
        [`${question.Column2}_validation_2`]: "",
        [`${question.Column2}_validation_1`]: "",
        [`${question.Column2}_validation`]: "",
        [a]: b,
        // [`${question.Column2}_validation`]: "",
      }));
      //   setIsAskedRight(false);
      //   onSelectChange(a, b, c);
    }

    if (b === "Mismatch") {
      setIsMismatched(false);
      onSelectChange(a, b, c);
      setIsLastSelected(true);
      setIsVoterIdValidation2Open(false);
    } else {
      setIsVoterIdValidation2Open(true);
      setIsLastSelected(false);
      //   setIsMismatched(true);

      if (
        b?.toLowerCase()?.includes("prompting ") &&
        !b?.toLowerCase()?.includes("no prompting")
      ) {
        setIsMismatched(false);
      } else {
        setIsMismatched(true);
      }

      setResponses((prev) => ({
        ...prev,
        [`${question.Column2}_input`]: "",
        [`${question.Column2}_actual`]: "",
        [`${question.Column2}_validation_2`]: "",
        [`${question.Column2}_validation_1`]: "",
        // [`${question.Column2}_validation`]: "",
      }));
      // onSelectChange(`${question.Column2}_input`, "");
      // onSelectChange(`${question.Column2}_actual`, "");
      // onSelectChange(`${question.Column2}_validation_2`, "");
      // onSelectChange(`${question.Column2}_validation_1`, "");
      // onSelectChange(`${question.Column2}_validation`, "");
    }

    if (b === "Respondent answer without Prompting") {
      setPrompting(false);
      onSelectChange(a, b, c);
    } else {
      setPrompting(true);
      setResponses((prev) => ({
        ...prev,
        [`${question.Column2}_input`]: "",
        [`${question.Column2}_actual`]: "",
        [`${question.Column2}_validation_2`]: "",
        [`${question.Column2}_validation_1`]: "",
        // [`${question.Column2}_validation`]: "",
        [a]: b,
      }));
      // onSelectChange(`${question.Column2}_input`, "");
      // onSelectChange(`${question.Column2}_actual`, "");
      // onSelectChange(`${question.Column2}_validation_2`, "");
      // onSelectChange(`${question.Column2}_validation_1`, "");
      // onSelectChange(`${question.Column2}_validation`, "");
    }
    if (b === "Respondent answer after Prompting") {
      setAfterPrompting(false);
      onSelectChange(a, b, c);
    } else {
      setAfterPrompting(true);
      setResponses((prev) => ({
        ...prev,
        [`${question.Column2}_input`]: "",
        [`${question.Column2}_actual`]: "",
        [`${question.Column2}_validation_2`]: "",
        // [`${question.Column2}_validation_1`]: "",
        // [`${question.Column2}_validation`]: "",
        [a]: b,
      }));
      // onSelectChange(`${question.Column2}_input`, "");
      // onSelectChange(`${question.Column2}_actual`, "");
      // onSelectChange(`${question.Column2}_validation_2`, "");
      // onSelectChange(`${question.Column2}_validation_1`, "");
      // onSelectChange(`${question.Column2}_validation`, "");
    }
  };

  const isFraudDisabled =
    !fraudLists.includes(removeLeadingSpace(question?.Column1)) && isFraud;

  const isWithOutActualLists = !withOutActualLists.includes(
    removeLeadingSpace(question?.Column1)
  );

  return (
    <>
      {removeLeadingSpace(question?.Column1) === "Response Style" && (
        <div className="col-span-3" />
      )}

      <Card className="p-3 shadow-none border border-black bg-white">
        <div className="space-y-4">
          <div>
            <Label className="text-lg font-medium leading-relaxed">
              {question.Column1}
              {/* {console.log(question?.Column1)} */}
              <span className="text-red-400">*</span>
            </Label>
          </div>

          {/* questions validations */}
          {isWithOutActualLists && (
            <div>
              <Label>Response</Label>
              <Input
                className={
                  "border border-black outline-none focus:outline-none disabled:opacity-100 bg-gray-200"
                }
                disabled={true}
                readonly={true}
                // placeholder="Non-editable answer."
                onChange={
                  (e) => onInputChange()
                  // question.Column2 || index.toString(),
                  // e.target.value
                }
                // value={
                //   responses[`${question.Column2 || index.toString()}_input`] || ""

                // }
                value={inputData[question?.Input]}
              />
            </div>
          )}
          {question.Validation && (
            <SelectOption
              // className={
              //   "!border !border-black outline-none focus:outline-none !disabled:opacity-100 bg-gray-200"
              // }
              // disabled={true}
              validationType="question"
              disabled={isShow}
              label="Question validation option"
              column="Validation"
              options={question.Validation}
              questionId={`${question.Column2}_question_validation`}
              value={responses[`${question.Column2}_question_validation`]}
              onChange={onSelectedChange}
            />
          )}
          <div className="flex flex-col gap-4 mt-4 ">
            {question.Column13 && (
              <SelectOption
                disabled={isShow || (isAskedRight && question.Validation)}
                validationType="answer"
                label={isWithOutActualLists && "Answer validation option 1"}
                column="Column13"
                options={question.Column13}
                questionId={
                  isWithOutActualLists
                    ? `${question.Column2}_validation`
                    : question.Column2
                }
                value={
                  responses[
                    isWithOutActualLists
                      ? `${question.Column2}_validation`
                      : question.Column2
                  ]
                }
                onChange={
                  isWithOutActualLists
                    ? onSelectedChange
                    : onSelectedBotDataChange
                }
                // onChange={onSelectChange}
              />
            )}
            {/* text */}
            {question.Column14 && question.Column2 !== "voter_id" && (
              <SelectOption
                disabled={isShow || prompting || false}
                //   disabled={isMismatched || isShow || prompting}
                label="Answer validation option 2"
                column="Column14"
                validationType="answer"
                options={question.Column14}
                questionId={`${question.Column2}_validation_1`}
                value={responses[`${question.Column2}_validation_1`]}
                onChange={onSelectChangeExceptional}
              />
            )}

            {question.Column14 && question.Column2 === "voter_id" && (
              <SelectOption
                disabled={isVoterIdValidation2Open}
                //   disabled={isMismatched || isShow || prompting}
                label="Answer validation option 2"
                column="Column14"
                validationType="answer"
                options={question.Column14}
                questionId={`${question.Column2}_validation_1`}
                value={responses[`${question.Column2}_validation_1`]}
                onChange={onSelectChangeExceptional}
              />
            )}

            {question.Column15 && (
              <SelectOption
                disabled={isShow || afterPrompting}
                label="Answer validation option 3"
                column="Column15"
                validationType="answer"
                options={question.Column15}
                questionId={`${question.Column2}_validation_2`}
                value={responses[`${question.Column2}_validation_2`]}
                onChange={onSelectChangeExceptional}
                //   onChange={()=> console.log('i am clicked', "Column15")}
              />
            )}
            {/* {question.Column13 && !isLastSelected && ( */}

            {question.Column13 &&
              isWithOutActualLists &&
              question.Column2 !== "voter_id" && (
                <div className="">
                  <Label>Actual Texts</Label>
                  <div>
                    {question.Column2 === "gender" ? (
                      // Gender Field as Dropdown
                      <select
                        className={`border border-black rounded-md shadow-sm focus:outline-none ring-0 bg-gray-200 disabled:opacity-100 p-2 w-full ${
                          isMismatched || isShow ? "cursor-not-allowed" : ""
                        }`}
                        data-stlx-validation={
                          isMismatched || isShow
                            ? "--"
                            : `${question.Column2}_actual`
                        }
                        disabled={isMismatched || isShow}
                        onChange={(e) =>
                          onInputChange(
                            `${question.Column2}_actual`,
                            e.target.value
                          )
                        }
                        value={responses[`${question.Column2}_actual`] || ""}
                      >
                        <option value="" disabled></option>
                        {genderOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    ) : question.Column2 === "caste" ? (
                      <select
                        className={`border border-black rounded-md shadow-sm focus:outline-none ring-0 bg-gray-200 disabled:opacity-100 p-2 w-full ${
                          isMismatched || isShow ? "cursor-not-allowed" : ""
                        }`}
                        data-stlx-validation={
                          isMismatched || isShow
                            ? "--"
                            : `${question.Column2}_actual`
                        }
                        disabled={isMismatched || isShow}
                        onChange={(e) =>
                          onInputChange(
                            `${question.Column2}_actual`,
                            e.target.value
                          )
                        }
                        value={responses[`${question.Column2}_actual`] || ""}
                      >
                        <option value="" disabled></option>
                        {casteOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    ) : question.Column2 === "age" ? (
                      <select
                        className={`border border-black rounded-md shadow-sm focus:outline-none ring-0 bg-gray-200 disabled:opacity-100 p-2 w-full ${
                          isMismatched || isShow ? "cursor-not-allowed" : ""
                        }`}
                        data-stlx-validation={
                          isMismatched || isShow
                            ? "--"
                            : `${question.Column2}_actual`
                        }
                        disabled={isMismatched || isShow}
                        onChange={(e) =>
                          onInputChange(
                            `${question.Column2}_actual`,
                            e.target.value
                          )
                        }
                        value={responses[`${question.Column2}_actual`] || ""}
                      >
                        <option value="" disabled></option>
                        {ageOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    ) : question.Column15 ? (
                      // Regular Input Field
                      <Input
                        type={
                          question.Column2 === "phone_no" ? "number" : "text"
                        }
                        className="border border-black rounded-md shadow-sm outline-none focus:outline-none disabled:opacity-100 bg-gray-200 ring-0"
                        // disabled={(isMismatched && isPartyLed) || isMismatched}
                        data-stlx-validation={
                          isMismatched ? "--" : `${question.Column2}_actual`
                        }
                        disabled={isMismatched}
                        onChange={(e) => {
                          let value = e.target.value;

                          // If phone_no, ensure only numbers and limit to 10 characters
                          if (question.Column2 === "phone_no") {
                            value = value.replace(/\D/g, "").slice(0, 10);
                          }

                          onInputChange(`${question.Column2}_actual`, value);
                        }}
                        value={responses[`${question.Column2}_actual`] || ""}
                        maxLength={
                          question.Column2 === "phone_no" ? 10 : undefined
                        }
                      />
                    ) : (
                      // Regular Input Field
                      <Input
                        type={
                          question.Column2 === "phone_no" ? "number" : "text"
                        }
                        className="border border-black rounded-md shadow-sm outline-none focus:outline-none disabled:opacity-100 bg-gray-200 ring-0"
                        data-stlx-validation={
                          isMismatched || isShow
                            ? "--"
                            : `${question.Column2}_actual`
                        }
                        disabled={isMismatched || isShow}
                        onChange={(e) => {
                          let value = e.target.value;

                          // If phone_no, ensure only numbers and limit to 10 characters
                          if (question.Column2 === "phone_no") {
                            value = value.replace(/\D/g, "").slice(0, 10);
                          }

                          onInputChange(`${question.Column2}_actual`, value);
                        }}
                        value={responses[`${question.Column2}_actual`] || ""}
                        maxLength={
                          question.Column2 === "phone_no" ? 10 : undefined
                        }
                      />
                    )}
                  </div>
                  {/* <Input
                    className="border border-black rounded-md shadow-sm outline-none focus:outline-none disabled:opacity-100 bg-gray-200 ring-0"
                    disabled={isMismatched || isShow}
                    onChange={(e) =>
                      onInputChange(
                        `${question.Column2}_actual`,
                        e.target.value
                      )
                    }
                    value={responses[`${question.Column2}_actual`] || ""}
                  /> */}
                </div>
              )}

            {/* {question.Column15 && (
            <Input
                    type={question.Column2 === "phone_no" ? "number" : "text"}
                    className="border border-black rounded-md shadow-sm outline-none focus:outline-none disabled:opacity-100 bg-gray-200 ring-0"
                    disabled={isPartyLed}
                    onChange={(e) => {
                        let value = e.target.value;

                        // If phone_no, ensure only numbers and limit to 10 characters
                        if (question.Column2 === "phone_no") {
                        value = value.replace(/\D/g, "").slice(0, 10);
                        }

                        onInputChange(`${question.Column2}_actual`, value);
                    }}
                    value={responses[`${question.Column2}_actual`] || ""}
                    maxLength={question.Column2 === "phone_no" ? 10 : undefined}
                    />
          )} */}

            {!question.Column13 && (
              <div className="">
                <Label>Actual Texts</Label>
                <Input
                  className={
                    "border border-black outline-none focus:outline-none disabled:opacity-100 bg-gray-200"
                  }
                  data-stlx-validation={
                    isShow || isLastSelected
                      ? "--"
                      : `${question.Column2}_actual`
                  }
                  disabled={isShow || isLastSelected}
                  placeholder="Enter additional information"
                  onChange={(e) =>
                    onInputChange(`${question.Column2}_actual`, e.target.value)
                  }
                  value={responses[`${question.Column2}_actual`] || ""}
                />
              </div>
            )}
          </div>
        </div>

        {!question.Column13 && (
          <div className="">
            <Label>Actual Texts</Label>
            <Input
              data-stlx-validation={
                isShow || isLastSelected ? "--" : `${question.Column2}_actual`
              }
              disabled={isShow || isLastSelected}
              placeholder="Enter additional information"
              onChange={(e) => onInputChange(question.Column2, e.target.value)}
              value={responses[`${question.Column2}_input`] || ""}
            />
          </div>
        )}
      </Card>
    </>
  );
}
