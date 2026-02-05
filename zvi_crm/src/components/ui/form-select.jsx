// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Label } from "./label";
// import { cn } from "@/lib/utils";

// export function FormSelect({
//   label,
//   options,
//   value,
//   onChange,
//   required = false,
//   className,
//   error,
//   name,
//   lang = "",
//   keys = ["value", "label"],
//   placeholder = "-- Select --",
// }) {
//   return (
//     <div className={cn("space-y-2", className)}>
//       {label && (
//         <Label htmlFor={name} className="flex items-center text-sm font-medium">
//           {label}
//           {required && <span className="text-red-500 ml-1">*</span>}
//         </Label>
//       )}
//       <Select value={value} onValueChange={onChange} name={name}>
//         <SelectTrigger
//           className={cn(
//             "w-full bg-gray-100 border-gray-200",
//             error && "border-red-500"
//           )}
//         >
//           <SelectValue placeholder={placeholder} />
//         </SelectTrigger>
//         <SelectContent>
//           {options.map((option) => (
//             <SelectItem key={option[keys[0]]} value={option[keys[0]]}>
//               {console.log(option[keys[1]])}
//               {lang ? option[keys[1]][lang] : option[keys[1]]}
//             </SelectItem>
//           ))}
//         </SelectContent>
//       </Select>
//       {error && <p className="text-sm text-red-500">{error}</p>}
//     </div>
//   );
// }
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "./label";
import { cn } from "@/lib/utils";

export function FormSelect({
  label,
  options,
  value,
  onChange,
  required = false,
  className,
  error,
  name,
  placeholder = "-- Select --",
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={name} className="flex items-center text-sm font-medium">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </Label>
      <Select value={value} onValueChange={onChange} name={name}>
        <SelectTrigger
          className={cn(
            "w-full bg-gray-100 border-gray-200",
            error && "border-red-500"
          )}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}
