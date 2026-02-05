import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export function FormInput({
  label,
  name,
  value,
  onChange,
  required = false,
  className,
  error,
  placeholder,
  type = "text",
  disabled = false,
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <Label
        htmlFor={name}
        className="flex items-center text-sm font-medium text-gray-700"
      >
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </Label>
      <Input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className={cn(
          "bg-gray-300 ring-1 ring-black text-black font-semibold disabled:text-black border-black",
          error && "border-red-500",
          "focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        )}
      />
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}
