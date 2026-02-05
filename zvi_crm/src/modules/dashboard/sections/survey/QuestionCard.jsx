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

export function QuestionCard({ question, onUpdate, onDelete }) {
  const addOption = () => {
    onUpdate({
      ...question,
      options: [...question.options, createEmptyOption()],
    });
  };

  const removeOption = (index) => {
    onUpdate({
      ...question,
      options: question.options.filter((_, i) => i !== index),
    });
  };

  const updateOptionText = (optionIndex, lang, value) => {
    const newOptions = [...question.options];
    newOptions[optionIndex] = {
      ...newOptions[optionIndex],
      text: { ...newOptions[optionIndex].text, [lang]: value },
    };
    onUpdate({ ...question, options: newOptions });
  };

  return (
    <Card className="p-6">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Select
              value={question.type}
              onValueChange={(value) =>
                onUpdate({ ...question, type: value})
              }
            >
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="text">Text</SelectItem>
                <SelectItem value="single_choice">Single Choice</SelectItem>
                <SelectItem value="multiple_choice">Multiple Choice</SelectItem>
                <SelectItem value="numeric">Numeric</SelectItem>
                <SelectItem value="rating">Rating</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex items-center gap-2">
              <Switch
                checked={question.required}
                onCheckedChange={(checked) =>
                  onUpdate({ ...question, required: checked })
                }
              />
              <span className="text-sm">Required</span>
            </div>
          </div>
          <Button
            variant="destructive"
            size="icon"
            onClick={onDelete}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>

        <QuestionTextInputs
          text={question.text}
          onUpdate={(newText) => onUpdate({ ...question, text: newText })}
        />

        {['multiple_choice', 'single_choice'].includes(question.type) && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">Options</h3>
              <Button
                variant="outline"
                size="sm"
                onClick={addOption}
                className="flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Option
              </Button>
            </div>
            
            <OptionsAccordion
              options={question.options}
              onUpdateOption={updateOptionText}
              onRemoveOption={removeOption}
            />
          </div>
        )}
      </div>
    </Card>
  );
}