import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

import toast, { Toaster } from "react-hot-toast";
import LocalStorageService from "@/utils/localStorage";
import { userService } from "@/axios/axios";

const SpeedDialActions = () => {
  const [breakActive, setBreakActive] = useState(false);
  const [timer, setTimer] = useState(0);
  const [selectedBreak, setSelectedBreak] = useState("");
  const [startTime, setStartTime] = useState(null);
  const [isActionVisible, setIsActionVisible] = useState(false);
  const userData = LocalStorageService.getUser();
  const accessUserRole = ["admin", "superadmin"];
  if (!userData?.email) return <></>;
  if (accessUserRole.includes(userData?.role)) return <></>;
  const actions = [
    { label: "Tea Break" },
    { label: "Bio Break" },
    { label: "Lunch Break" },
    { label: "Team Huddle" },
    { label: "Quality Break" },
    { label: "Training Break" },
  ];

  useEffect(() => {
    const savedBreak = JSON.parse(localStorage.getItem("currentBreak"));
    if (savedBreak) {
      setSelectedBreak(savedBreak.breakType);
      setBreakActive(savedBreak.active);
      setStartTime(new Date(savedBreak.startTime));
      setTimer(savedBreak.timer);
    }
  }, []);

  useEffect(() => {
    let interval;
    if (breakActive) {
      interval = setInterval(() => {
        setTimer((prev) => {
          const newTime = prev + 1;
          // Save updated break data in localStorage or send to server
          const breakData = {
            breakType: selectedBreak,
            startTime: startTime.toISOString(),
            active: breakActive,
            timer: newTime,
          };
          localStorage.setItem("currentBreak", JSON.stringify(breakData));
          return newTime;
        });
      }, 1000); // Update timer every second
    }

    return () => clearInterval(interval); // Cleanup interval when component unmounts or break ends
  }, [breakActive, selectedBreak, startTime]);

  const startBreak = async (breakType) => {
    const now = new Date();
    // const breakData = {
    //   breaks: [
    //     {
    //       breakType: "string",
    //       startTime: new Date(),
    //       // endTime: Date,
    //       // duration: Number
    //     },
    //   ],
    //   // breakType,
    //   // startTime: now.toISOString(),

    //   // timer: 0,
    // };
    // active: true,
    const breakData = {
      breakType,
      startTime: now.toISOString(),
      active: true,
      timer: 0,
    };

    setSelectedBreak(breakType);
    setBreakActive(true);
    setTimer(0);
    setStartTime(now);
    toast.success(`${breakType} has started!`);
    localStorage.setItem("currentBreak", JSON.stringify(breakData));

    try {
      const result = await userService.startBreak(breakData);
      toast.success(result?.message);
    } catch (error) {
      toast.error(error?.message);
    }
  };

  const exitBreak = async () => {
    const endTime = new Date();
    const currentBreak = JSON.parse(localStorage.getItem("currentBreak"));

    if (currentBreak) {
      const updatedBreak = {
        ...currentBreak,
        endTime: endTime.toISOString(),
        active: false,
      };

      localStorage.setItem("currentBreak", JSON.stringify(updatedBreak));
      toast.success(`${currentBreak.breakType} has ended!`);

      try {
        const result = await userService.endBreak(updatedBreak);
        if (result?.success) {
          toast.success(result?.message);
          localStorage.removeItem("currentBreak");
        }
      } catch (error) {
        toast.error(error?.message);
      }
    }

    setBreakActive(false);
    setTimer(0);
    setSelectedBreak("");
    setStartTime(null);
  };

  const toggleActions = () => {
    setIsActionVisible((prev) => !prev);
  };

  const timerString = () => {
    const hours = Math.floor(timer / 3600);
    const minutes = Math.floor((timer % 3600) / 60);
    const seconds = timer % 60;
    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <>
      {breakActive && (
        <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center">
          <h1 className="text-2xl font-bold mb-4">
            You are on a {selectedBreak}
          </h1>
          <p className="text-lg">
            Time Elapsed
          </p>
          <p className="text-lg mb-4 font-semibold">
            {timerString()}
          </p>
          <Button
            onClick={exitBreak}
            variant="default"
            className="px-6 py-2 bg-red-500 text-white rounded-full"
          >
            Exit
          </Button>
        </div>
      )}
      <div className="fixed bottom-4 right-4">
        <Button
          variant="default"
          className="rounded-full w-12 h-12 flex items-center justify-center bg-blue-500 hover:bg-blue-700 text-white"
          onClick={toggleActions}
        >
          BREAK
        </Button>
        {isActionVisible && (
          <div className="absolute w-48 right-0 bottom-16 !bg-transparent !border-0 !shadow-none p-4 space-y-2">
            {actions.map((action, index) => (
              <Button
                key={index}
                variant="ghost"
                className="flex items-center space-x-4 w-full shadow-lg bg-white text-white !bg-green-500"
                onClick={() => startBreak(action.label)}
              >
                <span className="text-sm">{action.label}</span>
              </Button>
            ))}
          </div>
        )}
      </div>

      <Toaster />
    </>
  );
};

export default SpeedDialActions;
