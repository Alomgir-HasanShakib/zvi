import converter from "json-2-csv";
import { errorResponse, successResponse } from "../utils/response.js";
import { getCallData, initiateCall } from "../services/calling.service.js";
import { v4 as uuidv4 } from "uuid";

import {
  tvcInputCols,
  tvcOutputColsOriginal,
  tvcExportCols,
  tvcOutputCols,
} from "../models/tvc.cols.js";
import { pullTvcData, pushTvcData } from "../cron/tvc.job.js";
import logger from "../utils/logger.js";

export const uploadCallingExcel = async (req, res) => {
  let connection;

  try {
    const csvData = req.body;

    if (!Array.isArray(csvData) || csvData.length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "No CSV data provided" });
    }

    const uploadDate = new Date();
    const formattedDate = uploadDate.toISOString().split("T")[0];

    connection = await mysqlDB.getConnection();
    await connection.beginTransaction();

    const inputValues = [];
    const outputValues = [];

    csvData.forEach((row) => {
      // Auto-handle key naming mismatches
      const get = (key1, key2) => row[key1] ?? row[key2] ?? null;

      const submission_id_dr = uuidv4();

      inputValues.push([
        submission_id_dr,
        formattedDate, // `Date`
        uploadDate, // batch_slot
        "PENDING", // crm_status
        get("agreement_no", "Agreement No"),
        get("customer_name", "Customer Name"),
        row["mobile"] ? parseInt(row["mobile"]) : null,
        get("scheme", "Scheme"),
        get("program_name", "Program Name"),
        get("category", "Category"),
        get("profession", "Profession"),
        row["emi_mob"] ? parseInt(row["emi_mob"]) : null,
        row["loan_amount"] ? parseFloat(row["loan_amount"]) : null,
        row["roi"] ? parseFloat(row["roi"]) : null,
        row["tenure_in_months"] || row["Tenure (In Months)"]
          ? parseInt(row["tenure_in_months"] || row["Tenure (In Months)"])
          : null,
        row["final_top_up_amount"] || row["Final Top Up Amount"]
          ? parseFloat(row["final_top_up_amount"] || row["Final Top Up Amount"])
          : null,
        row["final_top_up_pos_amount"] || row["Final Top Up + POS Amount"]
          ? parseFloat(
              row["final_top_up_pos_amount"] || row["Final Top Up + POS Amount"]
            )
          : null,
        get("state", "State"),
        get("aligned_to", "Aligned to"),
        get("agent_name", "Agent Name"),
        get("deviation", "Deviation"),
        get("disposition", "Disposition"),
        get("remarks", "Remarks"),
        get("disposition_agent", "Disposition Agent"),
      ]);

      outputValues.push([
        submission_id_dr,
        submission_id_dr,
        "PENDING", // crm_status
      ]);
    });

    // ✅ Insert into input table
    await connection.query(
      `INSERT INTO tele_input_tg_nt_r2 (
        submission_id_dr, \`Date\`, batch_slot, crm_status,
        agreement_no, customer_name, mobile, scheme,
        program_name, category, profession, emi_mob,
        loan_amount, roi, tenure, final_top_up_amount,
        final_top_up_pos_amount, state, aligned_to, agent_name,
        deviation, disposition, remarks, disposition_agent
      ) VALUES ${inputValues
        .map(
          () =>
            "(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
        )
        .join(", ")}`,
      inputValues.flat()
    );

    // ✅ Insert into output table
    await connection.query(
      `INSERT INTO tele_output_tg_nt_r2 (submission_id, input_ref, crm_status)
       VALUES ${outputValues.map(() => "(?, ?, ?)").join(", ")}`,
      outputValues.flat()
    );

    await connection.commit();

    return res.json({
      success: true,
      message: "CSV uploaded successfully",
      data: { inserted: csvData.length },
    });
  } catch (err) {
    if (connection) await connection.rollback();
    console.error("CSV Upload Error:", err);
    return res.status(500).json({
      success: false,
      message: "Database insertion failed",
      errors: err.message,
    });
  } finally {
    if (connection) connection.release();
  }
};
export const getTvcAssigned = async (req, res) => {
  let dbStlx;
  try {
    dbStlx = await mysqlDB.getConnection();
    await dbStlx.beginTransaction();

    const [[data]] = await dbStlx.query(
      `SELECT * FROM tele_input_tg_nt_r2 
       WHERE (crm_status = "ASSIGNED" OR crm_status = "PENDING" OR crm_status = "IN PROGRESS")
       OR ((assignment_time <= NOW() - INTERVAL 5 MINUTE) AND crm_status NOT IN ("COMPLETED","INCOMPLETE","IN PROGRESS"))
       ORDER BY batch_slot DESC LIMIT 1`
    );

    if (
      data &&
      (data.crm_status === "ASSIGNED" || data.crm_status === "PENDING")
    ) {
      await dbStlx.query(
        `UPDATE tele_input_tg_nt_r2 
         SET crm_status = "ASSIGNED", assignment_time = NOW() 
         WHERE submission_id_dr = ?`,
        [data.submission_id_dr]
      );
    }

    await dbStlx.commit();
    successResponse(res, data ? [data] : []);
  } catch (error) {
    if (dbStlx) await dbStlx.rollback();
    errorResponse(res, error.message);
  } finally {
    await dbStlx.release();
  }
};

export const startTvcProcess = async (req, res) => {
  let dbStlx;
  try {
    dbStlx = await mysqlDB.getConnection();
    const { id } = req.params;
    await dbStlx.beginTransaction();

    await dbStlx.query(
      `UPDATE tele_input_tg_nt_r2 
       SET crm_status = "IN PROGRESS"
       WHERE submission_id_dr = ? AND crm_status IN ("ASSIGNED","IN PROGRESS")`,
      [id]
    );

    const [[data]] = await dbStlx.query(
      `SELECT * FROM tele_input_tg_nt_r2 WHERE submission_id_dr = ?`,
      [id]
    );

    if (!data) throw new Error("Input record not found");

    await dbStlx.query(
      `INSERT IGNORE INTO tele_output_tg_nt_r2 (submission_id, input_ref, Disposition_1, Disposition_2, call_start_time, call_end_time, call_duration, call_url, crm_status)
       VALUES (?, ?, null, null, null, null, null, null, "INCOMPLETE")`,
      [data.submission_id_dr, data.submission_id_dr]
    );

    await dbStlx.commit();
    successResponse(res, data);
  } catch (error) {
    if (dbStlx) await dbStlx.rollback();
    errorResponse(res, error.message);
  } finally {
    await dbStlx.release();
  }
};

export const initiateTVCall = async (req, res) => {
  let dbStlx;
  try {
    dbStlx = await mysqlDB.getConnection();
    const { agentNumber, callerId } = req.user;
    const { submissionId, destNo } = req.body;

    await dbStlx.beginTransaction();

    const [[output]] = await dbStlx.query(
      `SELECT output.*, input.mobile AS phone_no 
       FROM tele_output_tg_nt_r2 AS output
       JOIN tele_input_tg_nt_r2 AS input ON output.input_ref = input.submission_id_dr
       WHERE output.submission_id = ? AND output.crm_status = "INCOMPLETE"`,
      [submissionId]
    );

    if (!output) throw new Error("Output record not found");
    if (destNo != output.phone_no) throw new Error("Phone number mismatch");

    const reply = await initiateCall(destNo.toString(), callerId, agentNumber);

    await dbStlx.query(
      `UPDATE tele_output_tg_nt_r2 SET call_url = ? WHERE submission_id = ?`,
      [reply.call_id || reply.recording_url || reply.call_url, submissionId]
    );

    await dbStlx.commit();
    successResponse(res, reply, "Call initiated");
  } catch (error) {
    if (dbStlx) await dbStlx.rollback();
    errorResponse(res, error.message);
  } finally {
    await dbStlx.release();
  }
};

export const submitResponse = async (req, res) => {
  let dbStlx;
  try {
    dbStlx = await mysqlDB.getConnection();
    const { id } = req.params;
    const data = req.body;
    console.log("this is the id" + id);
    console.log("this is the body", req.body);

    const isCompleted = data.disposition === "Complete";
    const crm_status = isCompleted ? "COMPLETED" : "INCOMPLETE";

    const outputCols = [
      "Disposition_1",
      "Disposition_2",
      "call_start_time",
      "call_end_time",
      "call_duration",
      "call_url",
      "crm_status",
    ];
    const outputColsJoined = outputCols.join(" = ?, ") + " = ? ";

    await dbStlx.beginTransaction();

    // First, fetch output without JOIN to isolate the issue
    const [[output]] = await dbStlx.query(
      `SELECT * FROM tele_output_tg_nt_r2 WHERE submission_id = ? AND crm_status = 'PENDING'`,
      [id]
    );

    if (!output) {
      // Optional: Log for debugging
      console.log(
        `No output found for submission_id: ${id}, crm_status: PENDING`
      );
      throw new Error("Output record not found.");
    }

    // Then, fetch input separately if needed for agent_name and aligned_to
    const [[input]] = await dbStlx.query(
      `SELECT agent_name, aligned_to FROM tele_input_tg_nt_r2 WHERE submission_id_dr = ?`,
      [output.input_ref]
    );

    if (!input) {
      logger.info(`No input found for input_ref: ${output.input_ref}`);
      throw new Error("Input record not found.");
    }

    // Merge agent info into output for consistency
    output.agent_name = input.agent_name;
    output.aligned_to = input.aligned_to;

   
    if (!output.call_url) throw new Error("Call URL/ID not found.");

    const callData = await getCallData(output.call_url);
    if (
      !callData ||
      !Array.isArray(callData.call_flow) ||
      !callData.call_flow.length
    ) {
      throw new Error("Call missed by the agent. Please try again.");
    }

    const startFlow = callData.call_flow.find(
      (f) => f.type === "Agent" && f.dialst === "Answered"
    );
    let startTime = null;
    if (startFlow) {
      const [datePart, timePart] = startFlow.readableTime.split(" ");
      const [day, month, year] = datePart.split("-");
      startTime = new Date(`${year}-${month}-${day}T${timePart}`);
    }

    const updateData = {
      Disposition_1: data.disposition || null,
      Disposition_2: data.sub_disposition || null,
      call_start_time: startTime,
      call_end_time: callData.end_stamp || null,
      call_duration: secondsToSqlTime(callData.answered_seconds || 0),
      call_url: callData.recording_url || output.call_url,
      crm_status: crm_status,
    };

    const prepData = outputCols.map((col) => updateData[col] || null);
    await dbStlx.query(
      `UPDATE tele_output_tg_nt_r2 SET ${outputColsJoined} WHERE submission_id = ?`,
      [...prepData, id]
    );

    await dbStlx.query(
      `UPDATE tele_input_tg_nt_r2 SET crm_status = ? WHERE submission_id_dr = ?`,
      [crm_status, output.input_ref]
    );

    if (data.disposition) {
      await dbStlx.query(
        `UPDATE tele_input_tg_nt_r2 SET disposition = ?, remarks = ? WHERE submission_id_dr = ?`,
        [data.disposition, data.remarks || null, output.input_ref]
      );
    }

    await dbStlx.commit();
    successResponse(res, callData);
  } catch (error) {
    if (dbStlx) await dbStlx.rollback();
    console.error(
      `Submit response error for id ${req.params.id}:`,
      error.message
    ); // Add logging here too
    errorResponse(res, error.message);
  } finally {
    await dbStlx.release();
  }
};

function secondsToSqlTime(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;
  const pad = (num) => String(num).padStart(2, "0");
  return `${pad(hours)}:${pad(minutes)}:${pad(remainingSeconds)}`;
}

export const getAllOutputs = async (req, res) => {
  let dbStlx;
  const { starts, ends } = req.query;

  let queryPart = "DATE(output.call_end_time) = CURDATE()";
  let queryParamsArr = [];
  if (starts) {
    if (ends) {
      queryPart = "DATE(output.call_end_time) BETWEEN ? AND ?";
      queryParamsArr = [starts, ends];
    } else {
      queryPart = "DATE(output.call_end_time) = ?";
      queryParamsArr = [starts];
    }
  }
  try {
    dbStlx = await mysqlDB.getConnection();
    const [surveys] = await dbStlx.query(
      `
        SELECT output.*, input.batch_slot 
        FROM tele_output_tg_nt_r2 AS output
        LEFT JOIN tele_input_tg_nt_r2 AS input
        ON output.input_ref = input.submission_id_dr
        WHERE ${queryPart}
        ORDER BY output.call_end_time DESC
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

  let queryPart = "DATE(output.call_end_time) = CURDATE()";
  let queryParamsArr = [];
  if (starts) {
    if (ends) {
      queryPart = "DATE(output.call_end_time) BETWEEN ? AND ?";
      queryParamsArr = [starts, ends];
    } else {
      queryPart = "DATE(output.call_end_time) = ?";
      queryParamsArr = [starts];
    }
  }
  try {
    dbStlx = await mysqlDB.getConnection();
    const [mergedData] = await dbStlx.query(
      `
        SELECT input.*, output.*
        FROM tele_input_tg_nt_r2 AS input
        LEFT JOIN tele_output_tg_nt_r2 AS output
        ON input.submission_id_dr = output.input_ref
        WHERE ${queryPart}
        ORDER BY output.call_end_time DESC
      `,
      queryParamsArr
    );

    if (!mergedData.length) {
      return res.status(404).json({ error: "No data found" });
    }

    const finalData = mergedData.map((d) => {
      const res = {};
      tvcExportCols.forEach((col) => {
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
    res.send(csvData);
  } catch (error) {
    console.error("Error generating CSV:", error);
    return res.status(500).json({ error: "Error generating CSV file" });
  } finally {
    await dbStlx.release();
  }
};

export const getTvcSummaryData = async (req, res) => {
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
        input.crm_status,
        output.crm_status
      FROM
        tele_input_tg_nt_r2 as input
      LEFT JOIN
        tele_output_tg_nt_r2 as output
      ON input.submission_id_dr = output.input_ref
      WHERE ${queryPart}
      ORDER BY input.batch_slot DESC`,
      queryParamsArr
    );

    const batchSlotDataMap = new Map();
    const data = [];
    tableData.forEach((row) => {
      const batchSlot = new Date(row.batch_slot).toString();
      if (batchSlot) {
        const status = row.crm_status || row.crm_status;
        const flag = ["COMPLETED", "INCOMPLETE"].includes(status);

        if (batchSlotDataMap.has(batchSlot)) {
          const d = data[batchSlotDataMap.get(batchSlot)];
          d.receivedCount += 1;
          if (flag) d.auditedCount += 1;
          else d.remainingCount += 1;
        } else {
          batchSlotDataMap.set(batchSlot, data.length);
          data.push({
            batchSlot,
            auditedCount: flag ? 1 : 0,
            receivedCount: 1,
            remainingCount: flag ? 0 : 1,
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

export const pullData = async (req, res) => {
  try {
    await pullTvcData(); // cron function from tvc.job.js
    successResponse(res, "TVC Data pull complete");
  } catch (error) {
    console.error("error: ", error);
    errorResponse(res, error.message);
  }
};

export const pushData = async (req, res) => {
  try {
    await pushTvcData(); // cron function from tvc.job.js
    successResponse(res, "TVC Data push complete");
  } catch (error) {
    console.error("error: ", error);
    errorResponse(res, error.message);
  }
};
