import { successResponse, errorResponse } from "../utils/response.js";
import logger from "../utils/logger.js";

export const getPendingFieldDocuments = async (req, res) => {
  let db;
  try {
    if (!["admin", "superadmin"].includes(req.user.role)) {
      return errorResponse(res, "Not authorized", 403);
    }

    db = await mysqlDB.getConnection();

    const [rows] = await db.query(
      `
      SELECT
        id,
        field_data_id,
        customer_name,
        customer_phone,
        bl_number,
        agent_name,
        document_type,
        file_url,
        uploaded_at
      FROM field_documents
      WHERE status = 'pending'
      ORDER BY uploaded_at DESC
      `
    );

    successResponse(res, rows);
  } catch (err) {
    errorResponse(res, err.message);
  } finally {
    if (db) await db.release();
  }
};


export const reviewFieldDocument = async (req, res) => {
  let db;
  try {
    const { documentId } = req.params;
    const { action, remarks } = req.body;

    if (!["APPROVE", "REJECT"].includes(action)) {
      throw new Error("Invalid action");
    }

    if (action === "REJECT" && !remarks) {
      throw new Error("Remarks required for rejection");
    }

    db = await mysqlDB.getConnection();
    await db.beginTransaction();

    const status = action === "APPROVE" ? "APPROVED" : "REJECTED";

    const [result] = await db.query(
      `
      UPDATE field_documents
      SET status = ?,
          rejection_reason = ?,
          reviewed_by = ?
      WHERE id = ? AND status = 'PENDING'
      `,
      [status, remarks || null, req.user.id, documentId]
    );

    if (!result.affectedRows) {
      throw new Error("Document already reviewed or not found");
    }

    await db.commit();
    successResponse(res, null, `Document ${status}`);
  } catch (err) {
    if (db) await db.rollback();
    errorResponse(res, err.message);
  } finally {
    if (db) await db.release();
  }
};
