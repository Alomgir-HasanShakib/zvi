import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";


export function SelectOption({
  label,
  column,
  options,
  questionId,
  value,
  onChange,
  disabled=false,
  classname="",
  validationType="",
}) {
  const getSelectOptions = (optionsString) => {
    return optionsString.split('\n').filter(Boolean);
  };

  return (
    <div data-stlx-validation={disabled ? "--" : questionId}>
      <Label>{label}</Label>
      <Select
        className={classname}
        disabled={disabled}
        onValueChange={(value) => onChange(questionId, value, column, validationType)}
        value={value}
      >
        <SelectTrigger>
          <SelectValue placeholder="Select option" />
        </SelectTrigger>
        <SelectContent>
          {getSelectOptions(options).map((option, i) => (
            <SelectItem key={i} value={option}>
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}