import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { LANGUAGES } from '@/utils/surveyData';

export function QuestionTextInputs({ text, onUpdate, title='Question Text', className,  }) {
  return (
    <Accordion type="single" collapsible className="w-full">
      <AccordionItem value="question-text">
        <AccordionTrigger>{title}</AccordionTrigger>
        <AccordionContent>
          <div className="grid grid-cols-2 gap-4 pt-4">
            {LANGUAGES.map((lang) => (
              <div key={lang.code} className="space-y-2 px-1">
                <label className="text-sm text-muted-foreground">
                  {lang.name}
                </label>
                <Input
                  value={text[lang.code] || ''}
                  onChange={(e) =>
                    onUpdate({ ...text, [lang.code]: e.target.value })
                  }
                  placeholder={`Enter ${lang.name} text`}
                />
              </div>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}