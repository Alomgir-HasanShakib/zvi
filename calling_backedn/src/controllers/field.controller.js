import { successResponse, errorResponse } from "../utils/response.js";
import logger from "../utils/logger.js";
import cloudinary from "../utils/cloudinary.js";
import User from "../models/user.model.js";


/* ===============================
   UPLOAD FIELD CSV (ADMIN)
================================ */
export const uploadFieldCsv = async (req, res) => {
  let db;
  try {
    const { rows, batchCode } = req.body;

    if (!Array.isArray(rows) || rows.length === 0) {
      throw new Error("No CSV data provided");
    }

    db = await mysqlDB.getConnection();

    const values = rows.map((r) => [
      r["BL Number"],
      r["Customer Name"],
      r["Phone no"],
      r["Address"],
      r["location"],
      r["Tl name"],
      batchCode,
    ]);

    await db.query(
      `INSERT INTO field_data
      (bl_number, customer_name, phone_no, address, location, tl_name, upload_batch_id)
      VALUES ?`,
      [values]
    );

    successResponse(res, null, "Field CSV uploaded successfully");
  } catch (error) {
    errorResponse(res, error.message);
  } finally {
    if (db) await db.release();
  }
};

/* ===============================
   ASSIGN FIELD DATA (ADMIN)
================================ */
export const assignFieldData = async (req, res) => {
  let db;
  try {
    const { fieldDataIds, agentId } = req.body;
    const adminId = req.user.id;

    if (!fieldDataIds?.length || !agentId) {
      throw new Error("Invalid payload");
    }

    db = await mysqlDB.getConnection();
    await db.beginTransaction();

    // deactivate previous assignments
    await db.query(
      `UPDATE field_assignments
       SET is_active = 0
       WHERE field_data_id IN (?)`,
      [fieldDataIds]
    );

    const values = fieldDataIds.map((id) => [id, agentId, adminId]);

    await db.query(
      `INSERT INTO field_assignments
      (field_data_id, agent_id, assigned_by)
      VALUES ?`,
      [values]
    );

    await db.query(
      `UPDATE field_data
       SET status = 'assigned'
       WHERE id IN (?)`,
      [fieldDataIds]
    );

    await db.commit();
    successResponse(res, null, "Field data assigned successfully");
  } catch (error) {
    if (db) await db.rollback();
    errorResponse(res, error.message);
  } finally {
    if (db) await db.release();
  }
};

/* ===============================
   AGENT → GET ASSIGNED FIELD DATA
================================ */
export const getAgentFieldData = async (req, res) => {
  let db;
  try {
    const agentId = req.user.id;
    db = await mysqlDB.getConnection();

    const [rows] = await db.query(
      `SELECT
        fd.*,
        fa.status AS assignment_status,
        fa.assigned_at
       FROM field_assignments fa
       JOIN field_data fd ON fd.id = fa.field_data_id
       WHERE fa.agent_id = ?
         AND fa.is_active = 1`,
      [agentId]
    );

    successResponse(res, rows);
  } catch (error) {
    errorResponse(res, error.message);
  } finally {
    if (db) await db.release();
  }
};

/* ===============================
   AGENT → START WORK
================================ */
export const startFieldWork = async (req, res) => {
  let db;
  try {
    const { fieldDataId } = req.params;
    const agentId = req.user.id;

    db = await mysqlDB.getConnection();
    await db.beginTransaction();

    const [result] = await db.query(
      `UPDATE field_assignments
       SET status = 'inprogress',
           started_at = NOW()
       WHERE field_data_id = ?
         AND agent_id = ?
         AND is_active = 1`,
      [fieldDataId, agentId]
    );

    if (result.affectedRows === 0) {
      throw new Error("Data not assigned to agent");
    }

    await db.query(
      `UPDATE field_data
       SET status = 'inprogress'
       WHERE id = ?`,
      [fieldDataId]
    );

    await db.commit();
    successResponse(res, null, "Field work started");
  } catch (error) {
    if (db) await db.rollback();
    errorResponse(res, error.message);
  } finally {
    if (db) await db.release();
  }
};
export const acceptFieldDataWithDocument = async (req, res) => {
  let db;
  try {
    const { fieldDataId } = req.params;
    const agentId = req.user.id;
    const agentName = req.user.name;

    const files = req.files;
    const types = req.body.document_types;

    if (!files || !files.length) {
      throw new Error("At least one document is required");
    }

    db = await mysqlDB.getConnection();
    await db.beginTransaction();

    /* -----------------------------
       Fetch field_data (customer snapshot)
    ----------------------------- */
    const [[fieldData]] = await db.query(
      `SELECT bl_number, customer_name, phone_no
       FROM field_data
       WHERE id = ?`,
      [fieldDataId]
    );

    if (!fieldData) {
      throw new Error("Field data not found");
    }

    /* -----------------------------
       Upload & Save Documents
    ----------------------------- */
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const docType = Array.isArray(types) ? types[i] : types;

      if (
        !["AADHAR", "PAN", "SELFIE", "ADDRESS_PROOF", "OTHER"].includes(
          docType
        )
      ) {
        throw new Error(`Invalid document type: ${docType}`);
      }

      const upload = await cloudinary.uploader.upload(file.path, {
        folder: "field_documents",
      });

      await db.query(
        `
        INSERT INTO field_documents
        (
          field_data_id,
          bl_number,
          customer_name,
          customer_phone,
          agent_id,
          agent_name,
          document_type,
          file_url,
          file_public_id,
          status
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'PENDING')
        `,
        [
          fieldDataId,
          fieldData.bl_number,
          fieldData.customer_name,
          fieldData.phone_no,
          agentId,
          agentName,
          docType,
          upload.secure_url,
          upload.public_id,
        ]
      );
    }

    /* -----------------------------
       Mark assignment & field_data complete
    ----------------------------- */
    await db.query(
      `
      UPDATE field_assignments
      SET agent_decision = 'accept',
          status = 'complete',
          completed_at = NOW()
      WHERE field_data_id = ?
        AND agent_id = ?
        AND is_active = 1
      `,
      [fieldDataId, agentId]
    );

    await db.query(
      `
      UPDATE field_data
      SET status = 'complete'
      WHERE id = ?
      `,
      [fieldDataId]
    );

    await db.commit();
    successResponse(res, null, "Documents uploaded and sent for admin review");
  } catch (error) {
    if (db) await db.rollback();
    errorResponse(res, error.message);
  } finally {
    if (db) await db.release();
  }
};

/* ===============================
   ADMIN → GET PENDING DOCUMENTS
================================ */
export const getPendingFieldDocuments = async (req, res) => {
  let db;
  try {
    if (!["admin", "superadmin"].includes(req.user.role)) {
      return errorResponse(res, "Not authorized", 403);
    }

    db = await mysqlDB.getConnection();

    const [rows] = await db.query(
      `SELECT
        fd.id,
        fd.document_type,
        fd.file_url,
        fd.status,
        fd.uploaded_at,
        u.name AS agent_name,
        f.bl_number,
        f.customer_name
       FROM field_documents fd
       JOIN field_data f ON f.id = fd.field_data_id
       JOIN users u ON u._id = fd.agent_id
       WHERE fd.status = 'pending'
       ORDER BY fd.uploaded_at DESC`
    );

    successResponse(res, rows);
  } catch (error) {
    errorResponse(res, error.message);
  } finally {
    if (db) await db.release();
  }
};

/* ===============================
   ADMIN → REVIEW DOCUMENT
================================ */
export const reviewFieldDocument = async (req, res) => {
  let db;
  try {
    const { id } = req.params;
    const { status, reason } = req.body;

    if (!["approved", "rejected"].includes(status)) {
      throw new Error("Invalid review status");
    }

    db = await mysqlDB.getConnection();

    await db.query(
      `UPDATE field_documents
       SET status = ?,
           reviewed_by = ?,
           reviewed_at = NOW(),
           rejection_reason = ?
       WHERE id = ?`,
      [status, req.user.id, reason || null, id]
    );

    successResponse(res, null, "Document review updated");
  } catch (error) {
    errorResponse(res, error.message);
  } finally {
    if (db) await db.release();
  }
};

export const rejectFieldData = async (req, res) => {
  let db;
  try {
    const { fieldDataId } = req.params;
    const { remark } = req.body;
    const agentId = req.user.id;

    db = await mysqlDB.getConnection();
    await db.beginTransaction();

    const [result] = await db.query(
      `UPDATE field_assignments
       SET agent_decision = 'reject',
           agent_remark = ?,
           status = 'complete',
           completed_at = NOW()
       WHERE field_data_id = ?
         AND agent_id = ?
         AND is_active = 1`,
      [remark || null, fieldDataId, agentId]
    );

    if (!result.affectedRows) {
      throw new Error("Data not assigned to agent");
    }

    await db.query(
      `UPDATE field_data
       SET status = 'complete'
       WHERE id = ?`,
      [fieldDataId]
    );

    await db.commit();
    successResponse(res, null, "Field task rejected and completed");
  } catch (error) {
    if (db) await db.rollback();
    errorResponse(res, error.message);
  } finally {
    if (db) await db.release();
  }
};



export const getAllFieldDataForAdmin = async (req, res) => {
  let dbStlx;
  try {
    // only admin & superadmin
    if (!["admin", "superadmin"].includes(req.user.role)) {
      return errorResponse(res, "Not authorized", 403);
    }

    dbStlx = await mysqlDB.getConnection();

    /* 1️⃣ Fetch field data + assignment (MySQL) */
    const [rows] = await dbStlx.query(
      `
      SELECT
        fd.id,
        fd.bl_number,
        fd.customer_name,
        fd.phone_no,
        fd.address,
        fd.location,
        fd.tl_name,

        COALESCE(fa.status, 'pending') AS status,
        fa.agent_id,
        fa.assigned_at

      FROM field_data fd
      LEFT JOIN field_assignments fa
        ON fa.field_data_id = fd.id
       AND fa.is_active = 1
      ORDER BY fd.id DESC
      `
    );

    /* 2️⃣ Collect unique agent_ids */
    const agentIds = [
      ...new Set(
        rows
          .map((r) => r.agent_id)
          .filter((id) => id) // remove null
      ),
    ];

    /* 3️⃣ Fetch users from MongoDB */
    let userMap = {};
    if (agentIds.length) {
      const users = await User.find(
        { _id: { $in: agentIds } },
        { name: 1 } // only name
      ).lean();

      users.forEach((u) => {
        userMap[u._id.toString()] = u.name;
      });
    }

    /* 4️⃣ Attach agent name to rows */
    const finalData = rows.map((row) => ({
      ...row,
      assigned_to: row.agent_id
        ? userMap[row.agent_id] || null
        : null,
      agent_id: undefined, // ❌ remove id from response
    }));

    successResponse(res, finalData, "Field data fetched");
  } catch (error) {
    logger.error("Field admin all error:", error.message);
    errorResponse(res, error.message);
  } finally {
    if (dbStlx) await dbStlx.release();
  }
};
