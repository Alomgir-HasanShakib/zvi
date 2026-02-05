import logger from "../utils/logger.js";
import { successResponse, errorResponse } from "../utils/response.js";

export const getDashboardStats = async (req, res) => {
  let dbStlx;
  try {
    dbStlx = await mysqlDB.getConnection();
    console.log("IM HERE");
    const [[{ inputLenTotalSurvey, inputLenTodaySurvey }]] = await dbStlx.query(
      `  
          SELECT
            (SELECT COUNT(*) FROM tg_nt_audit_input_r2) as inputLenTotalSurvey,
            (SELECT COUNT(*) FROM tg_nt_audit_input_r2 WHERE DATE(batch_slot) = CURDATE()) as inputLenTodaySurvey;
        `
    );

    const querySurveyCommonPart1 = `
      SELECT COUNT(*) FROM tg_nt_audit_input_r2 as input
      LEFT JOIN tg_nt_audit_output_r2_2 as output
      ON input.submission_id = output.submission_id
    `;

    const [
      [
        {
          outputCompletedLenTotalSurvey,
          outputCompletedLenTodaySurvey,
          outputIncompleteLenTotalSurvey,
          outputIncompleteLenTodaySurvey,
          outputPushedLenTotalSurvey,
          outputPushedLenTodaySurvey,
        },
      ],
    ] = await dbStlx.query(
      `
        SELECT
          (${querySurveyCommonPart1} WHERE output.audit_status = 'COMPLETED') as outputCompletedLenTotalSurvey,
          (${querySurveyCommonPart1} WHERE output.audit_status = 'COMPLETED' AND DATE(input.batch_slot) = CURDATE()) as outputCompletedLenTodaySurvey,
          (${querySurveyCommonPart1} WHERE output.audit_status = 'INCOMPLETE') as outputIncompleteLenTotalSurvey,
          (${querySurveyCommonPart1} WHERE output.audit_status = 'INCOMPLETE' AND DATE(input.batch_slot) = CURDATE()) as outputIncompleteLenTodaySurvey,
          (${querySurveyCommonPart1} WHERE output.pushed = TRUE) as outputPushedLenTotalSurvey,
          (${querySurveyCommonPart1} WHERE DATE(input.batch_slot) = CURDATE() AND output.pushed = TRUE) as outputPushedLenTodaySurvey;
      `
    );

    const [[{ inputLenTotalTvc, inputLenTodayTvc }]] = await dbStlx.query(
      `
        SELECT
          (SELECT COUNT(*) FROM tele_input_tg_nt_r2) as inputLenTotalTvc,
          (SELECT COUNT(*) FROM tele_input_tg_nt_r2 WHERE DATE(batch_slot) = CURDATE()) as inputLenTodayTvc;
      `
    );

    const queryTvcCommonPart1 = `
      SELECT COUNT(*) FROM tele_input_tg_nt_r2 as input
      LEFT JOIN tele_output_tg_nt_r2 as output
      ON input.submission_id_dr = output.submission_id
    `;

    const [
      [
        {
          outputCompletedLenTotalTvc,
          outputCompletedLenTodayTvc,
          outputIncompleteLenTotalTvc,
          outputIncompleteLenTodayTvc,
          outputPushedLenTotalTvc,
          outputPushedLenTodayTvc,
        },
      ],
    ] = await dbStlx.query(
      `
        SELECT
          (${queryTvcCommonPart1} WHERE output.tvc_status = 'COMPLETED') as outputCompletedLenTotalTvc,
          (${queryTvcCommonPart1} WHERE output.tvc_status = 'COMPLETED' AND DATE(input.batch_slot) = CURDATE()) as outputCompletedLenTodayTvc,
          (${queryTvcCommonPart1} WHERE output.tvc_status = 'INCOMPLETE') as outputIncompleteLenTotalTvc,
          (${queryTvcCommonPart1} WHERE output.tvc_status = 'INCOMPLETE' AND DATE(input.batch_slot) = CURDATE()) as outputIncompleteLenTodayTvc,
          (${queryTvcCommonPart1} WHERE output.pushed = TRUE) as outputPushedLenTotalTvc,
          (${queryTvcCommonPart1} WHERE DATE(input.batch_slot) = CURDATE() AND output.pushed = TRUE) as outputPushedLenTodayTvc;
      `
    );

    const overallSurveyData = [
      {
        key: "total_data",
        title: "Total Survey Data",
        subtitle: "Overall",
        value: inputLenTotalSurvey,
        bgColor: "bg-green-400",
      },
      {
        key: "completed_data",
        title: "Completed Survey Data",
        subtitle: "Overall",
        value: outputCompletedLenTotalSurvey,
        bgColor: "bg-violet-400",
      },
      {
        key: "incomplete_data",
        title: "Incomplete Survey Data",
        subtitle: "Overall",
        value: outputIncompleteLenTotalSurvey,
        bgColor: "bg-rose-400",
      },
      {
        key: "pushed_data",
        title: "Pushed Survey Data",
        subtitle: "Overall",
        value: outputPushedLenTotalSurvey,
        bgColor: "bg-blue-500",
      },
    ];

    const todaySurveyData = [
      {
        key: "today_total_survey_data",
        title: "Total Survey Data",
        subtitle: "Today",
        value: inputLenTodaySurvey,
        bgColor: "bg-green-500",
      },
      {
        key: "today_completed_survey_data",
        title: "Completed Survey Data",
        subtitle: "Today",
        value: outputCompletedLenTodaySurvey,
        bgColor: "bg-violet-400",
      },
      {
        key: "today_incomplete_survey_data",
        title: "Incomplete Survey Data",
        subtitle: "Today",
        value: outputIncompleteLenTodaySurvey,
        bgColor: "bg-pink-400",
      },
      {
        key: "today_pushed_survey_data",
        title: "Pushed Survey Data",
        subtitle: "Today",
        value: outputPushedLenTodaySurvey,
        bgColor: "bg-blue-500",
      },
    ];

    const overallTvcData = [
      {
        key: "total_data_tvc",
        title: "Total TVC Data",
        subtitle: "Overall",
        value: inputLenTotalTvc,
        bgColor: "bg-green-400",
      },
      {
        key: "completed_data_tvc",
        title: "Completed TVC Data",
        subtitle: "Overall",
        value: outputCompletedLenTotalTvc,
        bgColor: "bg-violet-400",
      },
      {
        key: "incomplete_data_tvc",
        title: "Incomplete TVC Data",
        subtitle: "Overall",
        value: outputIncompleteLenTotalTvc,
        bgColor: "bg-rose-400",
      },
      {
        key: "pushed_data_tvc",
        title: "Pushed TVC Data",
        subtitle: "Overall",
        value: outputPushedLenTotalTvc,
        bgColor: "bg-blue-500",
      },
    ];

    const todayTvcData = [
      {
        key: "today_total_tvc_data",
        title: "Total TVC Data",
        subtitle: "Today",
        value: inputLenTodayTvc,
        bgColor: "bg-green-500",
      },
      {
        key: "today_completed_tvc_data",
        title: "Completed TVC Data",
        subtitle: "Today",
        value: outputCompletedLenTodayTvc,
        bgColor: "bg-violet-400",
      },
      {
        key: "today_incomplete_tvc_data",
        title: "Incomplete TVC Data",
        subtitle: "Today",
        value: outputIncompleteLenTodayTvc,
        bgColor: "bg-pink-400",
      },
      {
        key: "today_pushed_tvc_data",
        title: "Pushed TVC Data",
        subtitle: "Today",
        value: outputPushedLenTodayTvc,
        bgColor: "bg-blue-500",
      },
    ];

    const data = [
      ...overallSurveyData,
      ...overallTvcData,
      ...todaySurveyData,
      ...todayTvcData,
    ];

    successResponse(res, data);
  } catch (err) {
    logger.error(err);
    errorResponse(res, err);
  } finally {
    if(dbStlx)
      dbStlx.release();
  }
};
