import {
  getCallData,
  initiateCall,
  initiateCallDialShree,
} from "../services/calling.service.js";

import User from "../models/user.model.js";

import logger from "../utils/logger.js";
import { successResponse, errorResponse } from "../utils/response.js";

/* ===============================
   UPLOAD SHEET DATA
================================ */
export const uploadCallData = async (req, res) => {
  let dbStlx;
  try {
    const { rows, batchCode } = req.body;
    dbStlx = await mysqlDB.getConnection();
    logger.info("csv data", rows);

    if (!Array.isArray(rows) || rows.length === 0) {
      throw new Error("No sheet data provided");
    }

    const values = rows.map((row) => [batchCode, JSON.stringify(row)]);

    await dbStlx.query(
      `INSERT INTO call_data (upload_batch_id, row_data)
       VALUES ?`,
      [values],
    );

    successResponse(res, null, "Data uploaded successfully");
  } catch (error) {
    errorResponse(res, error.message);
  } finally {
    if (dbStlx) await dbStlx.release();
  }
};

/* ===============================
   ASSIGN DATA TO AGENT (ADMIN)
================================ */
export const getAutoAssignedCall = async (req, res) => {
  let db;
  try {
    const agentId = req.user.id;

    db = await mysqlDB.getConnection();
    await db.beginTransaction();

    /* ------------------------------------------------
       1️⃣ First: already assigned or in-progress for this agent
    ------------------------------------------------ */
    const [[existing]] = await db.query(
      `
      SELECT 
        cd.id AS call_data_id,
        cd.row_data,
        ca.status,
        ca.assigned_at
      FROM call_assignments ca
      JOIN call_data cd ON cd.id = ca.call_data_id
      WHERE ca.agent_id = ?
        AND ca.is_active = 1
        AND ca.status IN ('pending','inprogress')
      ORDER BY ca.assigned_at DESC
      LIMIT 1
      `,
      [agentId],
    );

    if (existing) {
      await db.commit();
      return successResponse(res, [existing]);
    }

    /* ------------------------------------------------
       2️⃣ Else: pick expired assignment (timeout takeover)
       (5 minutes pending, not completed)
    ------------------------------------------------ */
    const [[expired]] = await db.query(
      `
      SELECT ca.id, ca.call_data_id
      FROM call_assignments ca
      WHERE ca.is_active = 1
        AND ca.status = 'pending'
        AND ca.assigned_at <= NOW() - INTERVAL 5 MINUTE
      ORDER BY ca.assigned_at ASC
      LIMIT 1
      `,
    );

    let callDataId = null;

    if (expired) {
      // deactivate old assignment
      await db.query(`UPDATE call_assignments SET is_active = 0 WHERE id = ?`, [
        expired.id,
      ]);

      callDataId = expired.call_data_id;
    } else {
      /* ------------------------------------------------
         3️⃣ Else: pick fresh unassigned call_data
      ------------------------------------------------ */
      const [[fresh]] = await db.query(
        `
        SELECT cd.id
        FROM call_data cd
        WHERE NOT EXISTS (
          SELECT 1 FROM call_assignments ca
          WHERE ca.call_data_id = cd.id
            AND ca.is_active = 1
        )
        ORDER BY cd.id ASC
        LIMIT 1
        `,
      );

      if (!fresh) {
        await db.commit();
        return successResponse(res, []); // no data available
      }

      callDataId = fresh.id;
    }

    /* ------------------------------------------------
       4️⃣ Assign to this agent
    ------------------------------------------------ */
    await db.query(
      `
      INSERT INTO call_assignments
      (
        call_data_id,
        agent_id,
        status,
        assigned_by,
        assigned_at,
        is_active
      )
      VALUES (?, ?, 'pending', 'AUTO', NOW(), 1)
      `,
      [callDataId, agentId],
    );

    /* ------------------------------------------------
       5️⃣ Return assigned data
    ------------------------------------------------ */
    const [[assigned]] = await db.query(
      `
      SELECT 
        cd.id AS call_data_id,
        cd.row_data,
        'pending' AS status,
        NOW() AS assigned_at
      FROM call_data cd
      WHERE cd.id = ?
      `,
      [callDataId],
    );

    await db.commit();
    successResponse(res, [assigned]);
  } catch (error) {
    if (db) await db.rollback();
    errorResponse(res, error.message);
  } finally {
    if (db) await db.release();
  }
};

/* ===============================
   START CALLING PROCESS
================================ */
export const startCallingProcess = async (req, res) => {
  let dbStlx;
  try {
    const { callDataId } = req.params;
    const agentId = req.user.id;

    dbStlx = await mysqlDB.getConnection();
    await dbStlx.beginTransaction();

    const [result] = await dbStlx.query(
      `UPDATE call_assignments
       SET status = 'inprogress',
           started_at = NOW()
       WHERE call_data_id = ?
         AND agent_id = ?
         AND is_active = 1
         AND status IN ('pending','inprogress')`,
      [callDataId, agentId],
    );

    if (result.affectedRows === 0) {
      throw new Error("Data not assigned or already completed");
    }

    await dbStlx.query(
      `INSERT IGNORE INTO call_process_output
       (call_data_id, agent_id)
       VALUES (?, ?)`,
      [callDataId, agentId],
    );

    // 🔥 FETCH INPUT DATA FOR UI
    const [[data]] = await dbStlx.query(
      `SELECT row_data
       FROM call_data
       WHERE id = ?`,
      [callDataId],
    );

    await dbStlx.commit();

    const r = data.row_data || {};

    // normalize for frontend
    successResponse(res, {
      agreement_no: r["BL Number"],
      customer_name: r["Customer Name"],
      scheme: r["Scheme"],
      profession: r["Profession"],
      emi_mob: r["MOB"],
      loan_amount: r["Loan Amount"],
      roi: r["ROI%"],
      tenure: r["Tenure (In Months)"],
      final_top_up_amount: r["Final pre-A Top Up Amount"],
      final_top_up_pos_amount: r["Final PreA-Top Up + POS Amount"],
      state: r["STATE"],
      aligned_to: r["Aligned Fresh Data"],
      agent_name: r["Agent Name"],
      deviation: r["Deviation Allowed"],
      mobile: r["Mobile"],
    });
  } catch (error) {
    if (dbStlx) await dbStlx.rollback();
    errorResponse(res, error.message);
  } finally {
    if (dbStlx) await dbStlx.release();
  }
};

/* ===============================
   INITIATE CALL 
================================ */
export const initiateCallProcess = async (req, res) => {
  let db;
  try {
    const { callDataId } = req.params;
    const { id: agentId, agentNumber } = req.user;

    logger.info("CALL INITIATE CONTEXT", {
      agentId,
      agentNumber,
      callDataId,
    });

    db = await mysqlDB.getConnection();
    await db.beginTransaction();

    const [[row]] = await db.query(
      `
      SELECT ca.status, cd.row_data
      FROM call_assignments ca
      JOIN call_data cd ON cd.id = ca.call_data_id
      WHERE ca.call_data_id = ?
        AND ca.agent_id = ?
        AND ca.is_active = 1
      `,
      [callDataId, agentId],
    );

    if (!row) throw new Error("Data not assigned to agent");
    if (row.status !== "inprogress") throw new Error("Call not started yet");

    const phone = row.row_data?.["Mobile"];
    if (!phone) throw new Error("Phone number not found");

    //  ONLY initiate call
    const reply = await initiateCallDialShree({
      to: phone.toString(),
      agentUser: agentNumber,
      vendorLeadCode: callDataId.toString(),
    });

    await db.commit();

    successResponse(res, reply, "Call initiated");
  } catch (err) {
    if (db) await db.rollback();
    errorResponse(res, err.message);
  } finally {
    if (db) await db.release();
  }
};

export const dialShreeCallDataHook = async (req, res) => {
  let db;
  try {
    const callData = req.body;

    if (callData.campaign !== process.env.DIALSHREE_CAMPAIGN) {
      throw new Error("Wrong campaign: " + callData.campaign);
    }

    const updateData = {
      call_url: callData.recording_url || null,
      call_start_time: callData.call_start_time
        ? callData.call_start_time.replace(" ", "T")
        : null,
      call_end_time: callData.call_end_time
        ? callData.call_end_time.replace(" ", "T")
        : null,
      call_duration: Number(callData.talk_time || 0),
      process_status: "COMPLETE",
    };

    db = await mysqlDB.getConnection();
    await db.beginTransaction();

    // vendor_lead_code === call_data_id
    await db.query(
      `
      UPDATE call_process_output
      SET ?
      WHERE call_data_id = ?
      `,
      [updateData, callData.vendor_lead_code],
    );

    await db.query(
      `
      UPDATE call_assignments
      SET status = 'complete',
          completed_at = NOW()
      WHERE call_data_id = ?
        AND is_active = 1
      `,
      [callData.vendor_lead_code],
    );

    await db.commit();

    logger.info("DialShree hook processed", {
      callDataId: callData.vendor_lead_code,
    });

    successResponse(res, {
      status: true,
      message: "Call data received",
    });
  } catch (err) {
    if (db) await db.rollback();
    logger.error("DialShree Hook Error", err);
    errorResponse(res, err.message);
  } finally {
    if (db) await db.release();
  }
};

/* ===============================
   SUBMIT DISPOSITION RESPONSE
================================ */
export const submitResponse = async (req, res) => {
  let dbStlx;
  try {
    dbStlx = await mysqlDB.getConnection();

    const { callDataId } = req.params;
    const data = req.body;
    const agentId = req.user.id;

    const isCompleted = data.disposition === "Complete";
    const processStatus = isCompleted ? "COMPLETE" : "INCOMPLETE";
    const assignmentStatus = isCompleted ? "complete" : "inprogress";

    await dbStlx.beginTransaction();

    /* --------------------------------
       1. Fetch output process row
    -------------------------------- */
    const [[output]] = await dbStlx.query(
      `SELECT *
       FROM call_process_output
       WHERE call_data_id = ?
         AND agent_id = ?
         AND process_status = 'INCOMPLETE'`,
      [callDataId, agentId],
    );

    if (!output) {
      throw new Error("Output process not found or already completed");
    }

    if (!output.call_url) {
      throw new Error("Call URL/ID not found");
    }

    /* --------------------------------
       2. Get call details from dialer
    -------------------------------- */
    const callData = await getCallData(output.call_url);

    if (
      !callData ||
      !Array.isArray(callData.call_flow) ||
      !callData.call_flow.length
    ) {
      throw new Error("Call missed by the agent. Please try again.");
    }

    /* --------------------------------
       3. Calculate call start time
    -------------------------------- */
    const startFlow = callData.call_flow.find(
      (f) => f.type === "Agent" && f.dialst === "Answered",
    );

    let startTime = null;
    if (startFlow?.readableTime) {
      const [datePart, timePart] = startFlow.readableTime.split(" ");
      const [day, month, year] = datePart.split("-");
      startTime = new Date(`${year}-${month}-${day}T${timePart}`);
    }

    /* --------------------------------
       4. Prepare update data
    -------------------------------- */
    const updateOutputData = {
      disposition_1: data.disposition || null,
      disposition_2: data.sub_disposition || null,
      call_start_time: startTime,
      call_end_time: callData.end_stamp || null,
      call_duration: callData.answered_seconds || 0,
      call_url: callData.recording_url || output.call_url,
      process_status: processStatus,
    };

    /* --------------------------------
       5. Update call_process_output
    -------------------------------- */
    await dbStlx.query(
      `UPDATE call_process_output
       SET
         disposition_1 = ?,
         disposition_2 = ?,
         call_start_time = ?,
         call_end_time = ?,
         call_duration = ?,
         call_url = ?,
         process_status = ?
       WHERE call_data_id = ?
         AND agent_id = ?`,
      [
        updateOutputData.disposition_1,
        updateOutputData.disposition_2,
        updateOutputData.call_start_time,
        updateOutputData.call_end_time,
        updateOutputData.call_duration,
        updateOutputData.call_url,
        updateOutputData.process_status,
        callDataId,
        agentId,
      ],
    );

    /* --------------------------------
       6. Update assignment status
    -------------------------------- */
    await dbStlx.query(
      `UPDATE call_assignments
       SET status = ?,
           completed_at = CASE WHEN ? = 'complete' THEN NOW() ELSE completed_at END
       WHERE call_data_id = ?
         AND agent_id = ?
         AND is_active = 1`,
      [assignmentStatus, assignmentStatus, callDataId, agentId],
    );

    await dbStlx.commit();
    successResponse(res, callData, "Disposition submitted successfully");
  } catch (error) {
    if (dbStlx) await dbStlx.rollback();
    logger.error(
      `Submit response error for callDataId ${req.params.callDataId}: ${error.message}`,
    );
    errorResponse(res, error.message);
  } finally {
    if (dbStlx) await dbStlx.release();
  }
};

export const getAllCallDataForAdmin = async (req, res) => {
  let dbStlx;
  try {
    // only admin / superadmin
    if (!["admin", "superadmin"].includes(req?.user?.role)) {
      return errorResponse(res, "Not authorized", 403);
    }

    dbStlx = await mysqlDB.getConnection();

    const [rows] = await dbStlx.query(
      `
      SELECT
        cd.id,
        cd.row_data,
        ca.status,
        ca.agent_id
      FROM call_data cd
      LEFT JOIN call_assignments ca
        ON ca.call_data_id = cd.id
       AND ca.is_active = 1
      ORDER BY cd.id DESC
      `,
    );

    successResponse(res, rows);
  } catch (error) {
    errorResponse(res, error.message);
  } finally {
    if (dbStlx) await dbStlx.release();
  }
};

export const getCompletedCallReport = async (req, res) => {
  let db;
  try {
    if (!["admin", "superadmin"].includes(req.user.role)) {
      return errorResponse(res, "Not authorized", 403);
    }

    db = await mysqlDB.getConnection();

    /* ---------------------------------------
       1️⃣ fetch completed call assignments
    ---------------------------------------- */
    const [rows] = await db.query(`
      SELECT
        ca.call_data_id,
        ca.agent_id,
        ca.completed_at,
        cd.upload_batch_id,
        cd.row_data
      FROM call_assignments ca
      JOIN call_data cd ON cd.id = ca.call_data_id
      WHERE ca.status = 'complete'
        AND ca.is_active = 1
      ORDER BY ca.completed_at DESC
    `);

    if (!rows.length) {
      return successResponse(res, []);
    }

    /* ---------------------------------------
       2️⃣ fetch agent names from MongoDB
    ---------------------------------------- */
    const agentIds = [...new Set(rows.map((r) => r.agent_id))];

    const agents = await User.find(
      { _id: { $in: agentIds } },
      { name: 1 },
    ).lean();

    const agentMap = new Map(agents.map((a) => [a._id.toString(), a.name]));

    /* ---------------------------------------
       3️⃣ shape final response
    ---------------------------------------- */
    const result = rows.map((r) => ({
      batchSlot: r.upload_batch_id,
      blNumber: r.row_data?.["BL Number"] || "-",
      customerName: r.row_data?.["Customer Name"] || "-",
      agentName: agentMap.get(r.agent_id) || "Unknown",
      completedAt: r.completed_at,
      status: "complete",
      callDataId: r.call_data_id,
    }));

    successResponse(res, result);
  } catch (err) {
    errorResponse(res, err.message);
  } finally {
    if (db) await db.release();
  }
};
