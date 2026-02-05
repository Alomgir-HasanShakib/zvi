import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import { QuestionCard } from './QuestionCard';


export function QuestionAccordion({
    questions,
    onUpdateQuestion,
    onDeleteQuestion,
}) {
    return (
        <Accordion type="multiple" className="space-y-4">
            {questions.map((question, index) => (
                <AccordionItem
                    // key={question._id.$oid}
                    // value={question._id.$oid}
                    key={String(index)}
                    value={String(index)}
                    className="border rounded-lg"
                >
                    <AccordionTrigger className="px-4">
                        <div className="flex items-center gap-4">
                            <span className="font-semibold">Question {index + 1}</span>
                            <span className="text-sm text-muted-foreground">
                                {question.text.en || 'Untitled Question'}
                            </span>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pb-4">
                        <QuestionCard
                            question={question}
                            onUpdate={(q) => onUpdateQuestion(index, q)}
                            onDelete={() => onDeleteQuestion(index)}
                        />
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
    );
}