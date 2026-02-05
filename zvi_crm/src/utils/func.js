import { LANGUAGES } from "./surveyData";

export function getModifiedUserRole(role) {
  switch (role) {
    case "audit":
      return "Audit Panel";
    case "admin":
      return "Admin Panel";
    case "superadmin":
      return "Super Admin Panel";
    default:
      return "Agent Panel";
  }
}

export function generateId() {
  return Math.random().toString(36).substr(2, 9);
}

export function createEmptyLocalizedText() {
  return LANGUAGES.reduce((acc, lang) => {
    acc[lang.code] = "";
    return acc;
  });
}

export function createEmptyOption() {
  return {
    text: createEmptyLocalizedText(),
    value: generateId(),
    // _id: { $oid: generateId() }
  };
}

export function createEmptyQuestion() {
  return {
    text: createEmptyLocalizedText(),
    type: "text",
    options: [],
    required: false,
    // _id: { $oid: generateId() }
  };
}
export function allKeysHaveValues(obj) {
  // Check if every key has a present value
  return Object.values(obj).every(
    (value) => value !== null && value !== undefined && value !== ""
  );
}

// export const removeLeadingSpace = (str) => {
//     return str.replace(/^\s+/, '');
//   };

export const removeLeadingSpace = (str) => {
    return str.replace(/^\s+|\s+$/g, '');
};