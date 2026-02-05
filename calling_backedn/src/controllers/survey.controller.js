import converter from "json-2-csv";
import {
  inputCols,
  outputCols2Original,
  outputCols2,
  exportCols,
} from "../models/survey.cols.js";
import { errorResponse, successResponse } from "../utils/response.js";
import { pullSurveyData, pushSurveyData } from "../cron/survey.job.js";
import logger from "../utils/logger.js";

export const getSurveys = async (req, res) => {
  let dbStlx;
  try {
    dbStlx = await mysqlDB.getConnection();
    await dbStlx.beginTransaction();

    const [surveys] = await dbStlx.query(
      ` 
        SELECT * FROM tg_nt_audit_input_r2 
        WHERE (agent_id = ? AND assignment_time >= NOW() - INTERVAL 5 MINUTE) 
        OR assignment_time <= NOW() - INTERVAL 5 MINUTE
        ORDER BY submission_date DESC
      `,
      [req.user.email]
    );
    // AND ac_num = 87

    let [outputs] = await dbStlx.query(
      "SELECT * FROM tg_nt_audit_output_r2_2"
    );
    const outputMap = new Map();
    outputs.forEach((output) => {
      outputMap.set(output.submission_id, output);
    });

    let finalDataList = surveys
      .map((survey) => ({
        submission_id: survey.submission_id,
        title: "Survey data",
        audit_duration: survey.completion_time,
        author_id: survey.agent_id,
        audit_status: outputMap.get(survey.submission_id)
          ? outputMap.get(survey.submission_id).audit_status
          : "PENDING",
      }))
      .filter((d) => {
        const outputFound = outputMap.get(d.submission_id);
        if (outputFound)
          return (
            outputFound.audit_status === "IN PROGRESS" &&
            outputFound.agent_id === req.user.email
          );
        return true;
      });
    //exclude submitted ones

    if (finalDataList.length) {
      await dbStlx.query(
        `
          UPDATE tg_nt_audit_input_r2 
          SET agent_id = ?, assignment_time = NOW() WHERE submission_id = ?
        `,
        [req.user.email, finalDataList[0].submission_id]
      );
      finalDataList = [finalDataList[0]];
    }

    await dbStlx.commit();
    // console.log(surveys);
    successResponse(res, finalDataList);
  } catch (error) {
    if (dbStlx) await dbStlx.rollback();
    errorResponse(res, error.message);
  } finally {
    await dbStlx.release();
  }
};

export const getSurveyAssigned = async (req, res) => {
  let dbStlx;
  try {
    dbStlx = await mysqlDB.getConnection();
    await dbStlx.beginTransaction();

    const [surveys] = await dbStlx.query(
      ` 
        SELECT input.submission_id, input.submission_date, output.audit_status
        FROM tg_nt_audit_input_r2 input
        LEFT JOIN tg_nt_audit_output_r2_2 output
        ON input.submission_id = output.submission_id
        WHERE ((input.agent_id = ? AND input.assignment_time >= NOW() - INTERVAL 5 MINUTE)
        OR input.assignment_time <= NOW() - INTERVAL 5 MINUTE)
        AND (output.audit_status NOT IN ("IN PROGRESS", "COMPLETED", "INCOMPLETE") 
        OR output.audit_status IS NULL
        OR output.audit_status = "IN PROGRESS" AND output.agent_id = ?)
        ORDER BY input.submission_date DESC LIMIT 1
      `,
      [req.user.email, req.user.email]
    );

    if (surveys.length) {
      await dbStlx.query(
        `
          UPDATE tg_nt_audit_input_r2 
          SET agent_id = ?, assignment_time = NOW() WHERE submission_id = ?
        `,
        [req.user.email, surveys[0].submission_id]
      );
      surveys[0].title = "Survey data";
    }

    await dbStlx.commit();
    // console.log(surveys);
    successResponse(res, surveys);
  } catch (error) {
    if (dbStlx) await dbStlx.rollback();
    errorResponse(res, error.message);
  } finally {
    await dbStlx.release();
  }
};

export const getSingleSurvey = async (req, res) => {
  let dbStlx;

  try {
    dbStlx = await mysqlDB.getConnection();
    const { id } = req.params;

    const [survey] = await dbStlx.query(
      "SELECT * FROM tg_nt_audit_input_r2 WHERE submission_id = ?",
      [id]
    );

    successResponse(res, survey);
  } catch (error) {
    errorResponse(res, error.message);
  } finally {
    await dbStlx.release();
  }
};

export const startProcess = async (req, res) => {
  let dbStlx;

  try {
    dbStlx = await mysqlDB.getConnection();
    const { id } = req.params;
    await dbStlx.beginTransaction();

    const [[output]] = await dbStlx.query(
      "SELECT * FROM tg_nt_audit_output_r2_2 WHERE submission_id = ?",
      [id]
    );

    const [[survey]] = await dbStlx.query(
      "SELECT * FROM tg_nt_audit_input_r2 WHERE submission_id = ?",
      [id]
    );

    if (output) {
      const flag = ["COMPLETED", "INCOMPLETE"].includes(output.audit_status);

      if (
        output.audit_status === "IN PROGRESS" &&
        output.agent_id !== req.user.email &&
        req.user.role !== "superadmin"
      ) {
        throw new Error(
          "You are not authorized, audit is already in progress. Please reload the page and try again."
        );
      } else if (flag) {
        throw new Error("Survey audit process was already completed.");
      }
      await dbStlx.query(
        "UPDATE tg_nt_audit_output_r2_2 SET agent_id = ?, audit_start_time = ?, audit_status = ? WHERE submission_id = ?",
        [req.user.email, new Date(), "IN PROGRESS", id]
      );
    } else {
      const dataTmp = {};

      outputCols2.forEach((col) => {
        dataTmp[col] = survey[col] ? survey[col] : null;
      });
      dataTmp.submission_id = id;
      dataTmp.agent_id = req.user.email;
      dataTmp.audit_start_time = new Date();
      dataTmp.audit_status = "IN PROGRESS";
      dataTmp.unique_id = id;
      dataTmp.submission_time = survey.submission_date;

      dataTmp.ac_num = dataTmp.ac_num || survey.AC_num || "";
      dataTmp.ac_name = dataTmp.ac_name || survey.AC_name || "";
      dataTmp.fa = dataTmp.fa || survey.FA || "";
      dataTmp.tl_id = dataTmp.tl_id || survey.TL_ID || "";

      const outputColsJoined = outputCols2.join(",");
      const outputColsFiller = [...outputCols2].fill("?").join(",");

      const query = `
      INSERT IGNORE INTO tg_nt_audit_output_r2_2 (
        ${outputColsJoined}    
        ) VALUES (
          ${outputColsFiller}
        )`;

      const data = outputCols2.map((col) => dataTmp[col]);

      await dbStlx.query(query, data);
      await dbStlx.query(
        "UPDATE tg_nt_audit_output_r2_1 SET audit_status = 'IN PROGRESS' WHERE submission_id = ?",
        [id]
      );
    }

    await dbStlx.commit();
    successResponse(res, survey);
  } catch (error) {
    if (dbStlx) await dbStlx.rollback();
    console.error(error);
    errorResponse(res, error.message);
  } finally {
    await dbStlx.release();
  }
};

export const submitResponse2 = async (req, res) => {
  let dbStlx;

  try {
    dbStlx = await mysqlDB.getConnection();
    const data = req.body;

    const introduction = data.introduction;

    const submission_id = data.submission_id;

    const Remarks = data.remarks;

    const transistion = data.transistion;

    // (╯‵□′)╯︵┻━┻
    data.voting_intention_vs_party_actual = data.voting_intention_vs_party_actual || data.vs_vote_now_actual;
    data.voting_intention_vs_party_question_validation = data.voting_intention_vs_party_question_validation || data.vs_vote_now_question_validation;
    data.voting_intention_vs_party_validation = data.voting_intention_vs_party_validation || data.vs_vote_now_validation;

    const endTime = new Date();

    await dbStlx.beginTransaction();

    const [[surveyOutput]] = await dbStlx.query(
      "SELECT * FROM tg_nt_audit_output_r2_2 WHERE submission_id = ?",
      [submission_id]
    );

    if (!surveyOutput) {
      throw new Error("Survey audit process was not started.");
    }
    if (["COMPLETED", "INCOMPLETE"].includes(surveyOutput.audit_status)) {
      throw new Error("Survey audit process was already completed.");
    }
    if (
      surveyOutput.agent_id !== req.user.email &&
      req.user.role !== "superadmin"
    ) {
      throw new Error("You are not authorized to submit this response.");
    }

    data.fa = data.fa || surveyOutput.fa;
    data.tl_id = data.tl_id || surveyOutput.tl_id;

    data.phone_number_validation =
      data.phone_number_validation || data.phone_no_validation;
    data.phone_number_actual = data.phone_number_actual || data.phone_no_actual;

    outputCols2
      .filter((outputCol) => inputCols.includes(outputCol))
      .map((col) => {
        data[col] = surveyOutput[col];
      });

    data.modify_time = endTime;
    data.completion_time = secondsToSqlTime(data.audit_duration);
    // data.completion_time = duration; ---- Should be sent from fe
    data.agent_id = req.user.email;
    data.audit_start_time = surveyOutput.audit_start_time;
    data.audit_status = [
      "audio_downloadable_playable",
      "audio_downloadable_playable_partially",
    ].includes(data.disposition)
      ? "COMPLETED"
      : "INCOMPLETE";
    data.unique_id = surveyOutput.unique_id;
    data.submission_time = surveyOutput.submission_time;
    data.introduction = introduction;
    data.Remarks = Remarks;
    data.transistion = transistion;

    const prepData = outputCols2.map((col) => data[col]);
    prepData.push(submission_id);

    const outputColsJoined = outputCols2.join(" = ?, ") + " = ? ";

    const query = `
      UPDATE tg_nt_audit_output_r2_2
      SET
        ${outputColsJoined}
      WHERE 
        submission_id = ?;
      `;

    await dbStlx.query(query, prepData);
    await dbStlx.query(
      "UPDATE tg_nt_audit_output_r2_1 SET audit_status = ? WHERE submission_id = ?",
      [data.audit_status, submission_id]
    );

    await dbStlx.commit();
    successResponse(res, "Survey response submitted successfully");
  } catch (error) {
    if (dbStlx) await dbStlx.rollback();
    console.error("error: ", error);
    errorResponse(res, error.message);
  } finally {
    await dbStlx.release();
  }
};

export const getAllOutputs = async (req, res) => {
  let dbStlx;
  const { starts, ends } = req.query;

  let queryPart = "DATE(output.modify_time) = CURDATE()";
  let queryParamsArr = [];
  if (starts) {
    if (ends) {
      queryPart = "DATE(output.modify_time) BETWEEN ? AND ?";
      queryParamsArr = [starts, ends];
    } else {
      queryPart = "DATE(output.modify_time) = ?";
      queryParamsArr = [starts];
    }
  }
  try {
    dbStlx = await mysqlDB.getConnection();
    const [surveys] = await dbStlx.query(
      `
        SELECT output.*, input.batch_slot FROM tg_nt_audit_output_r2_2 AS output
        LEFT JOIN tg_nt_audit_input_r2 AS input
        ON output.submission_id = input.submission_id
        WHERE ${queryPart}
        ORDER BY output.modify_time DESC
      `,
      queryParamsArr
    );

    successResponse(res, surveys, "Survey response get successfully");
  } catch (error) {
    console.error("Survey response get error:", error);
    return res
      .status(500)
      .json({ error: "Error getting response survey file" });
  } finally {
    await dbStlx.release();
  }
};

export const downloadAllOutputFields = async (req, res) => {
  let dbStlx;
  const { starts, ends } = req.query;

  let queryPart = "DATE(output.modify_time) = CURDATE()";
  let queryParamsArr = [];
  if (starts) {
    if (ends) {
      queryPart = "DATE(output.modify_time) BETWEEN ? AND ?";
      queryParamsArr = [starts, ends];
    } else {
      queryPart = "DATE(output.modify_time) = ?";
      queryParamsArr = [starts];
    }
  }
  try {
    dbStlx = await mysqlDB.getConnection();
    const [mergedData] = await dbStlx.query(
      `
        SELECT * FROM tg_nt_audit_input_r2 AS input
        LEFT JOIN tg_nt_audit_output_r2_2 AS output
        ON input.submission_id = output.submission_id
        WHERE ${queryPart}
        ORDER BY output.modify_time DESC
      `,
      queryParamsArr
    );

    if (!mergedData.length) {
      return res.status(404).json({ error: "No data found" });
    }

    const finalData = mergedData.map((d) => {
      const res = {};
      exportCols.forEach((col) => {
        res[col] = d[col] || "";
      });
      return res;
    });

    const csvData = converter.json2csv(finalData, {
      keys: Object.keys(finalData[0]),
      delimiter: {
        field: ",",
      },
      prependHeader: true,
      excelBOM: true,
      trimHeaderFields: true,
      trimFieldValues: true,
    });

    // Set headers for file download
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=survey_data_${Date.now()}.csv`
    );

    // Send the CSV file
    successResponse(res, csvData, "Survey response submitted successfully");
  } catch (error) {
    console.error("Error generating CSV:", error);
    return res.status(500).json({ error: "Error generating CSV file" });
  } finally {
    await dbStlx.release();
  }
};

export const pullData = async (req, res) => {
  try {
    await pullSurveyData();
    successResponse(res, "Data pull complete");
  } catch (error) {
    console.error("error: ", error);
  }
};

export const pushData = async (req, res) => {
  try {
    await pushSurveyData();
    successResponse(res, "Data push complete");
  } catch (error) {
    console.error("error: ", error);
  }
};

export const getSurveySummaryData = async (req, res) => {
  let dbStlx;
  const { starts, ends } = req.query;

  let queryPart = "DATE(input.batch_slot) = CURDATE()";
  let queryParamsArr = [];
  if (starts) {
    if (ends) {
      queryPart = "DATE(input.batch_slot) BETWEEN ? AND ?";
      queryParamsArr = [starts, ends];
    } else {
      queryPart = "DATE(input.batch_slot) = ?";
      queryParamsArr = [starts];
    }
  }

  try {
    dbStlx = await mysqlDB.getConnection();
    const [tableData] = await dbStlx.query(
      `SELECT
        input.batch_slot,
        output.*
      FROM
        tg_nt_audit_input_r2 as input
      LEFT JOIN
        tg_nt_audit_output_r2_2 as output 
      ON input.submission_id = output.submission_id
      WHERE ${queryPart}
      ORDER BY input.batch_slot DESC;
      `,
      queryParamsArr
    );
    const batchSlotDataMap = new Map(); // Map<string, number> key: batchSlot, val: dataIndex
    const data = [];
    tableData.forEach((row) => {
      const batchSlot = new Date(row.batch_slot).toString();

      if (batchSlot) {
        const flag = ["COMPLETED", "INCOMPLETE"].includes(row.audit_status);

        if (batchSlotDataMap.has(batchSlot)) {
          const d = data[batchSlotDataMap.get(batchSlot)];
          d.receivedCount += 1;
          if (flag) d.auditedCount += 1;
          else d.remainingCount += 1;
          if (row.pushed) d.pushedCount += 1;
        } else {
          batchSlotDataMap.set(batchSlot, data.length);
          data.push({
            batchSlot,
            auditedCount: flag ? 1 : 0,
            receivedCount: 1,
            remainingCount: flag ? 0 : 1,
            pushedCount: row.pushed ? 1 : 0,
          });
        }
      }
    });

    successResponse(res, data);
  } catch (err) {
    logger.error(err);
    errorResponse(res, err);
  } finally {
    await dbStlx.release();
  }
};

function secondsToSqlTime(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  // Padding with zeroes if necessary
  const pad = (num) => String(num).padStart(2, "0");

  return `${pad(hours)}:${pad(minutes)}:${pad(remainingSeconds)}`;
}
