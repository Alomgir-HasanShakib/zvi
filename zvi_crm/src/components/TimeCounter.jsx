import React, { useEffect, useState } from "react";

const TimeCounter = ({ disposition, setAuditDuration, nowPlaying }) => {
  const [time, setTime] = useState(0);
  const [isTabActive, setIsTabActive] = useState(false);
  const [localDisposition, setLocalDisposition] = useState(
    disposition.disposition
  );

  useEffect(() => {
    setAuditDuration(time);
  }, [time]);

  useEffect(() => {
    setLocalDisposition(disposition.disposition);
    setIsTabActive(disposition.disposition != "");
  }, [disposition]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && !nowPlaying) {
        // console.log("Tab is hidden or inactive" );
        setIsTabActive(false);
      } else {
        // console.log("Tab is active");
        setIsTabActive(true);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  useEffect(() => {
    let timerInterval;

    if ((isTabActive && localDisposition) || nowPlaying) {
      timerInterval = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    } else {
      clearInterval(timerInterval);
    }

    return () => clearInterval(timerInterval);
  }, [isTabActive, localDisposition, nowPlaying]);

  const formatTime = (timeInSeconds) => {
    const hours = Math.floor(timeInSeconds / 3600);
    const minutes = Math.floor((timeInSeconds % 3600) / 60);
    const seconds = Math.floor(timeInSeconds % 60);

    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
      2,
      "0"
    )}:${String(seconds).padStart(2, "0")}`;
  };

  return (
    <div className="text-xl flex flex-col">
      <p className="mr-2">Timer:</p>
      <span className="font-bold">{formatTime(time)}</span>
    </div>
  );
};

export default TimeCounter;
