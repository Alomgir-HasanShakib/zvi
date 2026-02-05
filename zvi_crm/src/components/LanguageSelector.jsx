// import React from 'react';
// import { useTranslation } from 'react-i18next';
// import { Globe } from 'lucide-react';
// // import { LocalStorageService } from '../services/LocalStorageService';
// // import { LANGUAGES } from '../constants/languages';
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select"
// import LocalStorageService from '@/utils/localStorage';
// import { LANGUAGES } from '@/utils/surveyData';

// const LanguageSelector = () => {
//   const { i18n } = useTranslation();

//   const handleLanguageChange = (language) => {
//     i18n.changeLanguage(language);
//     LocalStorageService.setLanguage(language);
//   };

//   return (
//     <div className="relative inline-block">
//       <Select value={i18n.language} onValueChange={handleLanguageChange}>
//         <SelectTrigger className="w-[180px]">
//           <Globe className="mr-2 h-4 w-4" />
//           <SelectValue placeholder="Select language" />
//         </SelectTrigger>
//         <SelectContent>
//           {LANGUAGES.map((lang) => (
//             <SelectItem key={lang.code} value={lang.code}>
//               {lang.name}
//             </SelectItem>
//           ))}
//         </SelectContent>
//       </Select>
//     </div>
//   );
// }

// export default LanguageSelector;

// ! v2

import React, { useState } from "react";
import { Globe } from "lucide-react";
// import { LocalStorageService } from '../services/LocalStorageService';
// import { LANGUAGES } from '../constants/languages';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import LocalStorageService from "@/utils/localStorage";
import { LANGUAGES } from "@/utils/surveyData";

const LanguageSelector = () => {
  const [selectedLanguage, setSelectedLanguage] = useState(() =>
    LocalStorageService.getLanguage()
  );

  const handleLanguageChange = (language) => {
    setSelectedLanguage(language);
    LocalStorageService.setLanguage(language);
  };

  // console.log(selectedLanguage);

  return (
    <div className="relative inline-block">
      <Select value={selectedLanguage} onValueChange={handleLanguageChange}>
        <SelectTrigger className="w-[180px]">
          <Globe className="mr-2 h-4 w-4" />
          <SelectValue placeholder="Select language" />
        </SelectTrigger>
        <SelectContent>
          {LANGUAGES.map((lang) => (
            <SelectItem key={lang.code} value={lang.code}>
              {lang.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default LanguageSelector;
