import React, { createContext, useContext, useState } from "react";

const BreakContext = createContext();

export const BreakProvider = ({ children }) => {
  const [breakActive, setBreakActive] = useState(false);
  const [selectedBreak, setSelectedBreak] = useState("");
  const [timer, setTimer] = useState(0);
  const [startTime, setStartTime] = useState(null);

  return (
    <BreakContext.Provider
      value={{
        breakActive,
        setBreakActive,
        selectedBreak,
        setSelectedBreak,
        timer,
        setTimer,
        startTime,
        setStartTime,
      }}
    >
      {children}
    </BreakContext.Provider>
  );
};

export const useBreak = () => useContext(BreakContext);
