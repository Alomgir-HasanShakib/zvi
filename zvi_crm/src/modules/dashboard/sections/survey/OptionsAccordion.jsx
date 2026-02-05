import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Minus } from 'lucide-react';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import { LANGUAGES } from '@/utils/surveyData';


export function OptionsAccordion({
    options,
    onUpdateOption,
    onRemoveOption,
}) {
    return (
        <Accordion type="multiple" className="space-y-2">
            {options.map((option, optionIndex) => (
                <AccordionItem
                    //   key={option._id.$oid}
                    //   value={option._id.$oid}
                    key={String(optionIndex)}
                    value={String(optionIndex)}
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
        </Accordion>
    );
}