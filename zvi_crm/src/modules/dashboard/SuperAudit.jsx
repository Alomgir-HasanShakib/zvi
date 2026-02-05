import React, { useEffect, useState } from "react";
import StatCard from "./sections/StatCard";
import DataTable from "./sections/DataTable";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { superAuditService } from "@/axios/axios";
import dayjs from "dayjs";
import SpeedDial from "@/components/SpeedDial";
import LocalStorageService from "@/utils/localStorage";
import { Helmet } from "react-helmet-async";

const columns = [
  { header: "SR", accessor: "serialNumber" },
  { header: "Slot Id", accessor: "_id" },
  { header: "Name", accessor: "title" },
  { header: "Date", accessor: "date" },
  { header: "Action", accessor: "action" },
];
const SuperAudit = () => {
  const userData = LocalStorageService.getUser();
  const [surveyData, setSurveyData] = useState([]);
  const [statsData, setStatsData] = useState([]);

  useEffect(() => {
    const getSurveys = async () => {
      try {
        const response = await superAuditService.getSurveys(
          userData?.assignedStates[0]
        );
        if (response?.success) {
          const modifiedArray = response?.data?.map((item, i) => {
            return {
              serialNumber: i + 1,
              _id: item.submission_id,
              title: item.title,
              date: dayjs(item.submission_date).format("YYYY-MM-DD HH:mm:ss"),
              action: (
                <Link to={`/data-process-super-audit/${item.submission_id}`}>
                  <Button className="bg-pink-400">Process</Button>
                </Link>
              ),
            };
          });

          setSurveyData(modifiedArray.slice(0, 1));
        }
      } catch (error) {
        handleApiError(error);
      }
    };
    const geStatsData = async () => {
      try {
        const response = await superAuditService.getStatsData();
        if (response?.success) {
          setStatsData([
            {
              title: "Completed Data",
              value: "04",
              bgColor: "bg-green-400",
            },
            {
              title: "Data Audible",
              value: "02",
              bgColor: "bg-violet-400",
            },
            {
              title: "Data Non Audible",
              value: "05",
              bgColor: "bg-rose-400",
            },
            {
              title: "Total Completed Data",
              value: "0",
              bgColor: "bg-[#F97316]",
            },
          ]);
        }
      } catch (error) {
        handleApiError(error);
      }
    };
    if (userData?.assignedStates?.length > 0) {
      getSurveys();
      // geStatsData();
    }

    const interval = setInterval(() => {
      getSurveys();
    }, 296000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Helmet>
        <title>Stelleronix | Manage-Data</title>
      </Helmet>
      <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="col-span-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {statsData.map((stat, index) => (
            <StatCard
              key={index}
              title={stat.title}
              value={stat.value}
              bgColor={`${stat.bgColor} !p-3`}
            />
          ))}
        </div>

        <div className="col-span-12 gap-6">
          <DataTable columns={columns} data={surveyData} />
        </div>
      </div>
      <SpeedDial />
    </>
  );
};

export default SuperAudit;
