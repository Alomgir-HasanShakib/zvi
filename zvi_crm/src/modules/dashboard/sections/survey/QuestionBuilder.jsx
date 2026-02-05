import { useState } from "react";
import { PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuestionAccordion } from "./QuestionAccordion";
import { createEmptyQuestion } from "@/utils/func";
import { QuestionTextInputs } from "./QuestionTextInputs";
import { OptionsAccordion } from "./OptionsAccordion";
import { QuestionTitle } from "./QuestionTitle";
import { FormSelect } from "@/components/ui/form-select";
import { languages } from "@/utils/surveyData";
import { surveyService } from "@/axios/axios";
import { states } from "@/utils/statesData";

const dispositionOptions = [
  { value: "valid", label: "Valid" },
  { value: "invalid", label: "Invalid" },
  { value: "unclear", label: "Unclear" },
];

export function QuestionBuilder() {
  const [surveyTitle, setSurveyTitle] = useState({
    title: {},
  });
  const [questions, setQuestions] = useState([]);

  const [formData, setFormData] = useState({
    states: "",
  });

  const addQuestion = () => {
    setQuestions([...questions, createEmptyQuestion()]);
  };

  const updateQuestion = (index, updatedQuestion) => {
    const newQuestions = [...questions];
    newQuestions[index] = updatedQuestion;
    setQuestions(newQuestions);
  };

  const deleteQuestion = (index) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  // console.log(formData);

  const handleUpdateState = (field) => (value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const onSubmitForm = async () => {
    const data = {
      title: surveyTitle.title,
      states: [formData?.states],
      description: "",
      questions: questions,
      active: true,
    };

    try {
      const response = await surveyService.createSurvey(data);
    //   console.log({ response });
      if (response?.success) {
      }
    } catch (error) {
      handleApiError(error);
    }
  };

  return (
    <div className="bg-white p-3 rounded-sm">
      {/* <div className="container mx-auto p-6 max-w-4xl"> */}
      <div className="container mx-auto p-6 ">
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">Create Survey Question</h1>
            <Button onClick={addQuestion} className="flex items-center gap-2">
              <PlusCircle className="w-5 h-5" />
              Add Question
            </Button>
          </div>

          <div className="border-b-2 pb-5">
            <h1 className="text-2xl font-bold mb-3">Survey Name</h1>

            <div className="flex gap-2">
              <QuestionTitle
                surveyTitle={surveyTitle}
                setSurveyTitle={setSurveyTitle}
              />
              <FormSelect
                // label="Dispositions"
                name="states"
                options={states}
                value={formData.states}
                onChange={handleUpdateState("states")}
                required
                className="w-64 md:w-96 rounded-sm md:mb-0"
              />
            </div>
            {/* 
                        <div className="flex gap-2">
                            <Button onClick={addQuestion} className="flex items-center gap-2 h-full">
                                <PlusCircle className="w-5 h-5" />
                                Add Question
                            </Button>
                        </div> */}
          </div>

          <div className="space-y-6">
            <QuestionAccordion
              questions={questions}
              onUpdateQuestion={updateQuestion}
              onDeleteQuestion={deleteQuestion}
            />

            {questions.length === 0 && (
              <div className="text-center py-12 bg-muted/30 rounded-lg">
                <p className="text-muted-foreground">
                  No questions yet. Click the "Add Question" button to get
                  started.
                </p>
              </div>
            )}
          </div>
          {questions.length > 0 && (
            <div className="text-center py-12 bg-muted/30 rounded-lg">
              <Button
                onClick={onSubmitForm}
                className="flex bg-green-600 items-center gap-2"
              >
                {/* <PlusCircle className="w-5 h-5" /> */}
                Submit Survey
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
