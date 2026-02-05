// import React, { useState } from "react";

// const SurveyForm = () => {
//   const [formData, setFormData] = useState({
//     familyMember: "",
//     gender: "",
//     isAssemblyName: "",
//     lokSabhaName: "",
//     vidhanSabhaName: "",
//     fieldAgent: "",
//     surveyProcess: "",
//     agentInfluenceAttempt: "",
//     surveyTargetOpinion: "",
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // Add your form submission logic here
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-6">
//       <div>
//         <label>1. Is your/or any other Family member's name is ___?</label>
//         <select
//           name="familyMember"
//           value={formData.familyMember}
//           onChange={handleChange}
//           className="form-select"
//         >
//           <option value="">Select</option>
//           <option value="yes_responder_name">Yes, Responder's Name</option>
//           <option value="yes_family_member_name">
//             Yes, Responders Family Member's Name
//           </option>
//           <option value="no">No</option>
//         </select>
//       </div>

//       <div>
//         <label>2. Gender of Responder:</label>
//         <select
//           name="gender"
//           value={formData.gender}
//           onChange={handleChange}
//           className="form-select"
//         >
//           <option value="">Select</option>
//           <option value="male">Male</option>
//           <option value="female">Female</option>
//           <option value="cant_say">Can't Say</option>
//         </select>
//       </div>

//       {/* Conditional Rendering for Assembly Question */}
//       {formData.gender === "no" && (
//         <>
//           <div>
//             <label>
//               2.1 Can you please tell me the name of your Lok Sabha?
//             </label>
//             <input
//               type="text"
//               name="lokSabhaName"
//               value={formData.lokSabhaName}
//               onChange={handleChange}
//               className="form-input"
//             />
//           </div>

//           <div>
//             <label>
//               2.2 Can you please tell me the name of your Vidhan Sabha?
//             </label>
//             <input
//               type="text"
//               name="vidhanSabhaName"
//               value={formData.vidhanSabhaName}
//               onChange={handleChange}
//               className="form-input"
//             />
//           </div>
//         </>
//       )}

//       {/* Question 4 Conditional Rendering */}
//       {formData.familyMember === "yes_responder_name" && (
//         <>
//           <div>
//             <label>
//               4. Did the field agents of India 360 come to survey you?
//             </label>
//             <select
//               name="fieldAgent"
//               value={formData.fieldAgent}
//               onChange={handleChange}
//               className="form-select"
//             >
//               <option value="">Select</option>
//               <option value="yes">Yes</option>
//               <option value="no">No</option>
//               <option value="do_not_remember">Do not remember</option>
//             </select>
//           </div>
//         </>
//       )}

//       {/* Question 5 Conditional Rendering */}
//       {formData.familyMember === "yes_responder_name" &&
//         formData.fieldAgent === "yes" && (
//           <div>
//             <label>5. How was the agent doing the interview process?</label>
//             <select
//               name="surveyProcess"
//               value={formData.surveyProcess}
//               onChange={handleChange}
//               className="form-select"
//             >
//               <option value="">Select</option>
//               <option value="good">Good</option>
//               <option value="very_good">Very Good</option>
//               <option value="bad">Bad</option>
//               <option value="very_bad">Very Bad</option>
//               <option value="cant_say">Can't say</option>
//             </select>
//           </div>
//         )}

//       {/* Question 6 Conditional Rendering */}
//       {formData.familyMember === "yes_responder_name" &&
//         formData.fieldAgent === "yes" && (
//           <div>
//             <label>
//               6. Are agents trying to make you say the name of any party or
//               MLA/MP?
//             </label>
//             <select
//               name="agentInfluenceAttempt"
//               value={formData.agentInfluenceAttempt}
//               onChange={handleChange}
//               className="form-select"
//             >
//               <option value="">Select</option>
//               <option value="inc_party">INC Party/MLA Name</option>
//               <option value="rjd_party">RJD Party/MLA Name</option>
//               <option value="bjp_party">BJP Party/MLA Name</option>
//               <option value="jdu_party">JDU Party/MLA Name</option>
//               <option value="ljp_party">LJP(R) Party/MLA Name</option>
//               <option value="no_party_name">
//                 The agent did not ask to take the name of any party or MLA
//               </option>
//               <option value="others">Others</option>
//             </select>
//           </div>
//         )}

//       {/* Question 7 Conditional Rendering */}
//       {formData.familyMember === "yes_responder_name" && (
//         <div>
//           <label>
//             7. According to you, this survey was conducted for whom?
//           </label>
//           <select
//             name="surveyTargetOpinion"
//             value={formData.surveyTargetOpinion}
//             onChange={handleChange}
//             className="form-select"
//           >
//             <option value="">Select</option>
//             <option value="media">Media</option>
//             <option value="current_state_govt">Current State Govt</option>
//             <option value="opposition">Opposition</option>
//             <option value="independent_candidate">Independent Candidate</option>
//             <option value="dont_know">Don't Know</option>
//             <option value="others">Others</option>
//           </select>
//         </div>
//       )}

//       <div>
//         <button
//           type="submit"
//           className="bg-blue-500 text-white py-2 px-4 rounded"
//         >
//           Submit
//         </button>
//       </div>
//     </form>
//   );
// };

// export default SurveyForm;
// import React, { useState } from "react";

// const SurveyForm = () => {
//   const [responses, setResponses] = useState({
//     familyMember: "",
//     gender: "",
//     assemblyName: "",
//     lokSabha: "",
//     vidhanSabha: "",
//     fieldAgent: "",
//     surveyProcess: "",
//     agentInfluence: "",
//     surveyTarget: "",
//   });

//   const handleInputChange = (event, question) => {
//     setResponses({
//       ...responses,
//       [question]: event.target.value,
//     });
//   };

//   return (
//     <div className="container mx-auto p-6 max-w-4xl bg-white rounded-lg shadow-lg">
//       <h1 className="text-2xl font-semibold text-center mb-6">
//         Tele-verification Questionnaire
//       </h1>

//       {/* Question 1: Family Member */}
//       <div className="mb-4">
//         <label className="block text-lg font-medium mb-2">
//           1. Is your/or any other Family member's name is ___?
//         </label>
//         <select
//           value={responses.familyMember}
//           onChange={(e) => handleInputChange(e, "familyMember")}
//           className="w-full p-2 border border-gray-300 rounded-md"
//         >
//           <option value="">Select</option>
//           <option value="responderName">Yes, Responder's Name</option>
//           <option value="familyMemberName">
//             Yes, Responders Family Member's Name
//           </option>
//           <option value="no">No</option>
//         </select>
//       </div>

//       {/* Question 2: Gender of Responder */}
//       <div className="mb-4">
//         <label className="block text-lg font-medium mb-2">
//           2. Gender of Responder
//         </label>
//         <select
//           value={responses.gender}
//           onChange={(e) => handleInputChange(e, "gender")}
//           className="w-full p-2 border border-gray-300 rounded-md"
//         >
//           <option value="">Select</option>
//           <option value="male">Male</option>
//           <option value="female">Female</option>
//           <option value="cantSay">Can't Say</option>
//         </select>
//       </div>

//       {/* Question 3: Assembly Name */}
//       <div className="mb-4">
//         <label className="block text-lg font-medium mb-2">
//           3. Is the name of your assembly ___?
//         </label>
//         <select
//           value={responses.assemblyName}
//           onChange={(e) => handleInputChange(e, "assemblyName")}
//           className="w-full p-2 border border-gray-300 rounded-md"
//         >
//           <option value="">Select</option>
//           <option value="yes">Yes</option>
//           <option value="notAVoter">Not a voter</option>
//           <option value="no">No</option>
//         </select>
//       </div>

//       {/* Conditional Question 2.1: Lok Sabha */}
//       {responses.assemblyName === "no" && (
//         <div className="mb-4">
//           <label className="block text-lg font-medium mb-2">
//             2.1 Can you please tell me the name of your Lok Sabha?
//           </label>
//           <input
//             type="text"
//             value={responses.lokSabha}
//             onChange={(e) => handleInputChange(e, "lokSabha")}
//             className="w-full p-2 border border-gray-300 rounded-md"
//             placeholder="Enter Lok Sabha name"
//           />
//         </div>
//       )}

//       {/* Conditional Question 2.2: Vidhan Sabha */}
//       {responses.assemblyName === "no" && (
//         <div className="mb-4">
//           <label className="block text-lg font-medium mb-2">
//             2.2 Can you please tell me the name of your Vidhan Sabha?
//           </label>
//           <input
//             type="text"
//             value={responses.vidhanSabha}
//             onChange={(e) => handleInputChange(e, "vidhanSabha")}
//             className="w-full p-2 border border-gray-300 rounded-md"
//             placeholder="Enter Vidhan Sabha name"
//           />
//         </div>
//       )}

//       {/* Question 4: Did the field agents come to survey? */}
//       {responses.familyMember === "responderName" && (
//         <div className="mb-4">
//           <label className="block text-lg font-medium mb-2">
//             4. Did the field agents of India 360 come to survey you?
//           </label>
//           <select
//             value={responses.fieldAgent}
//             onChange={(e) => handleInputChange(e, "fieldAgent")}
//             className="w-full p-2 border border-gray-300 rounded-md"
//           >
//             <option value="">Select</option>
//             <option value="yes">Yes</option>
//             <option value="no">No</option>
//             <option value="doNotRemember">Do not remember</option>
//           </select>
//         </div>
//       )}

//       {/* Question 5: How was the agent doing the interview process? */}
//       {responses.familyMember === "responderName" &&
//         responses.fieldAgent === "yes" && (
//           <div className="mb-4">
//             <label className="block text-lg font-medium mb-2">
//               5. How was the agent doing the interview process?
//             </label>
//             <select
//               value={responses.surveyProcess}
//               onChange={(e) => handleInputChange(e, "surveyProcess")}
//               className="w-full p-2 border border-gray-300 rounded-md"
//             >
//               <option value="">Select</option>
//               <option value="good">Good</option>
//               <option value="veryGood">Very Good</option>
//               <option value="bad">Bad</option>
//               <option value="veryBad">Very Bad</option>
//               <option value="cantSay">Can't say</option>
//             </select>
//           </div>
//         )}

//       {/* Question 6: Are agents trying to make you say the name of any party or MLA/MP? */}
//       {responses.familyMember === "responderName" &&
//         responses.fieldAgent === "yes" && (
//           <div className="mb-4">
//             <label className="block text-lg font-medium mb-2">
//               6. Are agents trying to make you say the name of any party or
//               MLA/MP?
//             </label>
//             <select
//               value={responses.agentInfluence}
//               onChange={(e) => handleInputChange(e, "agentInfluence")}
//               className="w-full p-2 border border-gray-300 rounded-md"
//             >
//               <option value="">Select</option>
//               <option value="inc">INC Party/MLA Name</option>
//               <option value="rjd">RJD Party/MLA Name</option>
//               <option value="bjp">BJP Party/MLA Name</option>
//               <option value="jdu">JDU Party/MLA Name</option>
//               <option value="ljp">LJP(R) Party/MLA Name</option>
//               <option value="no">
//                 The agent did not ask to take the name of any party or MLA
//               </option>
//               <option value="others">Others</option>
//             </select>
//           </div>
//         )}

//       {/* Question 7: According to you, this survey was conducted for whom? */}
//       {responses.familyMember === "responderName" && (
//         <div className="mb-4">
//           <label className="block text-lg font-medium mb-2">
//             7. According to you, this survey was conducted for whom?
//           </label>
//           <select
//             value={responses.surveyTarget}
//             onChange={(e) => handleInputChange(e, "surveyTarget")}
//             className="w-full p-2 border border-gray-300 rounded-md"
//           >
//             <option value="">Select</option>
//             <option value="media">Media</option>
//             <option value="currentStateGovt">Current State Govt</option>
//             <option value="opposition">Opposition</option>
//             <option value="independentCandidate">Independent Candidate</option>
//             <option value="dontKnow">Don’t Know</option>
//             <option value="others">Others</option>
//           </select>
//         </div>
//       )}

//       {/* Thank You Message (Static) */}
//       <div className="mb-4 text-center">
//         <p className="font-medium text-lg">
//           8. Thank you for your time. We would like to inform that the survey is
//           being conducted for media channels.
//         </p>
//       </div>
//     </div>
//   );
// };

// export default SurveyForm;
// import React, { useState } from "react";

// const SurveyForm = () => {
//   const [responses, setResponses] = useState({});
//   const [step, setStep] = useState(1); // Tracks the current step/question

//   const handleInputChange = (event, question) => {
//     setResponses({
//       ...responses,
//       [question]: event.target.value,
//     });
//     // Automatically proceed to the next question after answering
//     setStep(step + 1);
//   };

//   return (
//     <div className="container mx-auto p-6 max-w-4xl bg-white rounded-lg shadow-lg">
//       <h1 className="text-2xl font-semibold text-center mb-6">
//         Tele-verification Questionnaire
//       </h1>

//       {/* Question 1 */}
//       {step >= 1 && (
//         <div className="mb-4">
//           <label className="block text-lg font-medium mb-2">
//             1. Is your/or any other Family member's name is ___?
//           </label>
//           <select
//             value={responses.familyMember || ""}
//             onChange={(e) => handleInputChange(e, "familyMember")}
//             className="w-full p-2 border border-gray-300 rounded-md"
//           >
//             <option value="">Select</option>
//             <option value="responderName">Yes, Responder's Name</option>
//             <option value="familyMemberName">
//               Yes, Responders Family Member's Name
//             </option>
//             <option value="no">No</option>
//           </select>
//         </div>
//       )}

//       {/* Question 2 */}
//       {step >= 2 && (
//         <div className="mb-4">
//           <label className="block text-lg font-medium mb-2">
//             2. Gender of Responder
//           </label>
//           <select
//             value={responses.gender || ""}
//             onChange={(e) => handleInputChange(e, "gender")}
//             className="w-full p-2 border border-gray-300 rounded-md"
//           >
//             <option value="">Select</option>
//             <option value="male">Male</option>
//             <option value="female">Female</option>
//             <option value="cantSay">Can't Say</option>
//           </select>
//         </div>
//       )}

//       {/* Question 3 */}
//       {step >= 3 && (
//         <div className="mb-4">
//           <label className="block text-lg font-medium mb-2">
//             3. Is the name of your assembly ___?
//           </label>
//           <select
//             value={responses.assemblyName || ""}
//             onChange={(e) => handleInputChange(e, "assemblyName")}
//             className="w-full p-2 border border-gray-300 rounded-md"
//           >
//             <option value="">Select</option>
//             <option value="yes">Yes</option>
//             <option value="notAVoter">Not a voter</option>
//             <option value="no">No</option>
//           </select>
//         </div>
//       )}

//       {/* Conditional Questions Based on Assembly Name */}
//       {step >= 4 && responses.assemblyName === "no" && (
//         <>
//           <div className="mb-4">
//             <label className="block text-lg font-medium mb-2">
//               3.1 Can you please tell me the name of your Lok Sabha?
//             </label>
//             <input
//               type="text"
//               value={responses.lokSabha || ""}
//               onChange={(e) => handleInputChange(e, "lokSabha")}
//               className="w-full p-2 border border-gray-300 rounded-md"
//               placeholder="Enter Lok Sabha name"
//             />
//           </div>

//           <div className="mb-4">
//             <label className="block text-lg font-medium mb-2">
//               3.2 Can you please tell me the name of your Vidhan Sabha?
//             </label>
//             <input
//               type="text"
//               value={responses.vidhanSabha || ""}
//               onChange={(e) => handleInputChange(e, "vidhanSabha")}
//               className="w-full p-2 border border-gray-300 rounded-md"
//               placeholder="Enter Vidhan Sabha name"
//             />
//           </div>
//         </>
//       )}

//       {/* Question 4 */}
//       {step >= 5 && responses.familyMember === "responderName" && (
//         <div className="mb-4">
//           <label className="block text-lg font-medium mb-2">
//             4. Did the field agents of India 360 come to survey you?
//           </label>
//           <select
//             value={responses.fieldAgent || ""}
//             onChange={(e) => handleInputChange(e, "fieldAgent")}
//             className="w-full p-2 border border-gray-300 rounded-md"
//           >
//             <option value="">Select</option>
//             <option value="yes">Yes</option>
//             <option value="no">No</option>
//             <option value="doNotRemember">Do not remember</option>
//           </select>
//         </div>
//       )}

//       {/* Question 5 */}
//       {step >= 6 && responses.fieldAgent === "yes" && (
//         <div className="mb-4">
//           <label className="block text-lg font-medium mb-2">
//             5. How was the agent doing the interview process?
//           </label>
//           <select
//             value={responses.surveyProcess || ""}
//             onChange={(e) => handleInputChange(e, "surveyProcess")}
//             className="w-full p-2 border border-gray-300 rounded-md"
//           >
//             <option value="">Select</option>
//             <option value="good">Good</option>
//             <option value="veryGood">Very Good</option>
//             <option value="bad">Bad</option>
//             <option value="veryBad">Very Bad</option>
//             <option value="cantSay">Can't say</option>
//           </select>
//         </div>
//       )}

//       {/* Thank You Message */}
//       {step > 6 && (
//         <div className="mb-4 text-center">
//           <p className="font-medium text-lg">
//             Thank you for your time. We would like to inform you that the survey
//             is being conducted for media channels.
//           </p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default SurveyForm;
import React, { useState } from "react";

const SurveyForm = () => {
  const [responses, setResponses] = useState({});
  const [step, setStep] = useState(1); // Tracks the current step/question

  const handleInputChange = (event, question) => {
    setResponses({
      ...responses,
      [question]: event.target.value,
    });
    // Automatically proceed to the next question after answering
    setStep(step + 1);
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl bg-white rounded-lg shadow-lg">
      <h1 className="text-2xl font-semibold text-center mb-6">
        Tele-verification Questionnaire
      </h1>

      {step >= 1 && (
        <div className="mb-4">
          <label className="block text-lg font-medium mb-2">
            1. Is your/or any other Family member's name is ___?
          </label>
          <select
            value={responses.familyMember || ""}
            onChange={(e) => handleInputChange(e, "familyMember")}
            className="w-full p-2 border border-gray-300 rounded-md"
          >
            <option value="">Select</option>
            <option value="responderName">Yes, Responder's Name</option>
            <option value="familyMemberName">
              Yes, Responders Family Member's Name
            </option>
            <option value="no">No</option>
          </select>
        </div>
      )}

      {step >= 2 && (
        <div className="mb-4">
          <label className="block text-lg font-medium mb-2">
            2. Gender of Responder
          </label>
          <select
            value={responses.gender || ""}
            onChange={(e) => handleInputChange(e, "gender")}
            className="w-full p-2 border border-gray-300 rounded-md"
          >
            <option value="">Select</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="cantSay">Can't Say</option>
          </select>
        </div>
      )}

      {step >= 3 && (
        <div className="mb-4">
          <label className="block text-lg font-medium mb-2">
            3. Is the name of your assembly ___?
          </label>
          <select
            value={responses.assemblyName || ""}
            onChange={(e) => handleInputChange(e, "assemblyName")}
            className="w-full p-2 border border-gray-300 rounded-md"
          >
            <option value="">Select</option>
            <option value="yes">Yes</option>
            <option value="notAVoter">Not a voter</option>
            <option value="no">No</option>
          </select>
        </div>
      )}

      {step >= 4 && responses.assemblyName === "no" && (
        <>
          <div className="mb-4">
            <label className="block text-lg font-medium mb-2">
              3.1 Can you please tell me the name of your Lok Sabha?
            </label>
            <input
              type="text"
              value={responses.lokSabha || ""}
              onChange={(e) => handleInputChange(e, "lokSabha")}
              className="w-full p-2 border border-gray-300 rounded-md"
              placeholder="Enter Lok Sabha name"
            />
          </div>

          <div className="mb-4">
            <label className="block text-lg font-medium mb-2">
              3.2 Can you please tell me the name of your Vidhan Sabha?
            </label>
            <input
              type="text"
              value={responses.vidhanSabha || ""}
              onChange={(e) => handleInputChange(e, "vidhanSabha")}
              className="w-full p-2 border border-gray-300 rounded-md"
              placeholder="Enter Vidhan Sabha name"
            />
          </div>
        </>
      )}

      {step >= 5 && responses.familyMember === "responderName" && (
        <div className="mb-4">
          <label className="block text-lg font-medium mb-2">
            4. Did the field agents of India 360 come to survey you?
          </label>
          <select
            value={responses.fieldAgent || ""}
            onChange={(e) => handleInputChange(e, "fieldAgent")}
            className="w-full p-2 border border-gray-300 rounded-md"
          >
            <option value="">Select</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
            <option value="doNotRemember">Do not remember</option>
          </select>
        </div>
      )}

      {step >= 6 && responses.fieldAgent === "yes" && (
        <div className="mb-4">
          <label className="block text-lg font-medium mb-2">
            5. How was the agent doing the interview process?
          </label>
          <select
            value={responses.surveyProcess || ""}
            onChange={(e) => handleInputChange(e, "surveyProcess")}
            className="w-full p-2 border border-gray-300 rounded-md"
          >
            <option value="">Select</option>
            <option value="good">Good</option>
            <option value="veryGood">Very Good</option>
            <option value="bad">Bad</option>
            <option value="veryBad">Very Bad</option>
            <option value="cantSay">Can't say</option>
          </select>
        </div>
      )}

      {step >= 7 && responses.familyMember === "responderName" && (
        <div className="mb-4">
          <label className="block text-lg font-medium mb-2">
            6. Are agents trying to make you say the name of any party or
            MLA/MP?
          </label>
          <select
            value={responses.agentInfluence || ""}
            onChange={(e) => handleInputChange(e, "agentInfluence")}
            className="w-full p-2 border border-gray-300 rounded-md"
          >
            <option value="">Select</option>
            <option value="inc">INC Party/MLA Name</option>
            <option value="bjp">BJP Party/MLA Name</option>
            <option value="no">The agent did not ask</option>
          </select>
        </div>
      )}

      {step > 7 && (
        <div className="mb-4 text-center">
          <p className="font-medium text-lg">
            Thank you for your time. This survey is for media channels.
          </p>
        </div>
      )}
    </div>
  );
};

export default SurveyForm;
