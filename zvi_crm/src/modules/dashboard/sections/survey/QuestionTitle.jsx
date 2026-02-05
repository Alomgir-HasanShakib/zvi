import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Plus, Trash2 } from 'lucide-react';
import { OptionsAccordion } from './OptionsAccordion';
import { QuestionTextInputs } from './QuestionTextInputs';
import { createEmptyOption } from '@/utils/func';
import { LANGUAGES } from '@/utils/surveyData';
import { useState } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export function QuestionTitle({surveyTitle, setSurveyTitle}) {

    // const [question, setQuestion] = useState({
    //     name: {},
    // });
    // const [options, setOptions] = useState([]);

    // const addQuestion = () => {
    //     setQuestions([...questions, createEmptyQuestion()]);
    // };

    // const updateQuestion = (index, updatedQuestion) => {
    //     const newQuestions = [...questions];
    //     newQuestions[index] = updatedQuestion;
    //     setQuestions(newQuestions);
    // };

    // const deleteQuestion = (index) => {
    //     setQuestions(questions.filter((_, i) => i !== index));
    // };

    // const addOption = () => {
    //     onUpdate({
    //         ...question,
    //         options: [...question.options, createEmptyOption()],
    //     });
    // };

    // const removeOption = (index) => {
    //     onUpdate({
    //         ...question,
    //         options: question.options.filter((_, i) => i !== index),
    //     });
    // };

    // const updateOptionText = (optionIndex, lang, value) => {
    //     console.log(optionIndex, lang, value);
    //     // const newOptions = [...question.options];
    //     // newOptions[optionIndex] = {
    //     //     ...newOptions[optionIndex],
    //     //     text: { ...newOptions[optionIndex].text, [lang]: value },
    //     // };
    //     // // onUpdate({ ...question, options: newOptions });
    //     // setQuestions({ ...question, options: newOptions });
    // };

    // console.log(question);
    return (
        <Card className="px-5 w-full">
            <div className="space-y-0">

                <QuestionTextInputs
                    title='Survey Name'
                    text={surveyTitle?.title}
                    onUpdate={(newText) => setSurveyTitle({ ...surveyTitle, title: newText })}
                />

                {/* <OptionsAccordion
                    // options={question}
                    options={questions}
                    onUpdateOption={updateOptionText}
                    onRemoveOption={removeOption}
                /> */}

                {/* <Accordion type="multiple" className="space-y-2">
                    {options.map((option, optionIndex) => (
                        <AccordionItem
                            key={option._id.$oid}
                            value={option._id.$oid}
                            className="border rounded-lg"
                        >
                            <div className="flex items-center justify-between px-4">
                                <AccordionTrigger className="flex-1">
                                    <span className="font-medium">Option {optionIndex + 1}</span>
                                </AccordionTrigger>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => onRemoveOption(optionIndex)}
                                    className="h-8 w-8"
                                >
                                    <Minus className="h-4 w-4" />
                                </Button>
                            </div>
                            <AccordionContent className="px-4 pb-4">
                                <div className="grid grid-cols-2 gap-4 pt-4">
                                    {LANGUAGES.map((lang) => (
                                        <div key={lang.code} className="space-y-2">
                                            <label className="text-sm text-muted-foreground">
                                                {lang.name}
                                            </label>
                                            <Input
                                                value={option.text[lang.code] || ''}
                                                onChange={(e) =>
                                                    onUpdateOption(optionIndex, lang.code, e.target.value)
                                                }
                                                placeholder={`Enter ${lang.name} text`}
                                            />
                                        </div>
                                    ))}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion> */}
            </div>
        </Card>
    );
}