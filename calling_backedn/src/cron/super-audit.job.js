import {
  superAuditInputCols,
  superAuditOutputCols1,
  superAuditOutputCols2Original,
} from "../models/super-audit.cols.js";

export const pushSuperAuditData = async () => {
  const dumping_date = new Date();

  await mysqlDB.query("BEGIN");
  const [output1TableData] = await mysqlDB.query(
    "SELECT * FROM tg_nt_audit_output_r2_1_sup WHERE audit_status = 'COMPLETED' OR audit_status = 'INCOMPLETE'"
  );
  const [output2TableData] = await mysqlDB.query(
    "SELECT * FROM tg_nt_audit_output_r2_2_sup WHERE audit_status = 'COMPLETED' OR audit_status = 'INCOMPLETE'"
  );

  const outputCols1Joined = superAuditOutputCols1.join(",");
  const outputCols1Filler = [...superAuditOutputCols1].fill("?").join(",");

  const outputCols2Joined = superAuditOutputCols2Original.join(",");
  const outputCols2Filler = [...superAuditOutputCols2Original]
    .fill("?")
    .join(",");

  const query1 = `
      INSERT IGNORE INTO tg_nt_audit_output_r2_1_sup (
        ${outputCols1Joined}    
      ) VALUES (
        ${outputCols1Filler}
      )`;

  const query2 = `
      INSERT IGNORE INTO tg_nt_audit_output_r2_2_sup (
        ${outputCols2Joined}    
      ) VALUES (
        ${outputCols2Filler}
      )`;

  await dhruvMysqlDB.query("BEGIN");
  for (const d of output1TableData) {
    d.dumping_date = dumping_date;
    const tmp = superAuditOutputCols1.map((col) => d[col]);
    await dhruvMysqlDB.query(query1, tmp);
    await mysqlDB.query(
      "UPDATE tg_nt_audit_output_r2_1_sup SET dumping_date = ?, pushed = true WHERE submission_id = ? AND pushed = false",
      [d.dumping_date, d.submission_id]
    );
  }

  for (const d of output2TableData) {
    d.dumping_date = dumping_date;
    const tmp = superAuditOutputCols2Original.map((col) => d[col]);
    await dhruvMysqlDB.query(query2, tmp);
    await mysqlDB.query(
      "UPDATE tg_nt_audit_output_r2_2_sup SET dumping_date = ?, pushed = true WHERE submission_id = ? AND pushed = false",
      [d.dumping_date, d.submission_id]
    );
  }

  await dhruvMysqlDB.query("COMMIT");
  await mysqlDB.query("COMMIT");
};

export const pullSuperAuditData = async () => {
  const [inputTableData] = await dhruvMysqlDB.query(
    "SELECT * FROM tg_nt_audit_input_r2_sup"
  );

  const inputColsJoined = superAuditInputCols.join(",");
  const inputColsFiller = [...superAuditInputCols].fill("?").join(",");

  const outputCols1Joined = superAuditOutputCols1.join(",");
  const outputCols1Filler = [...superAuditOutputCols1].fill("?").join(",");

  const query1 = `
      INSERT IGNORE INTO tg_nt_audit_input_r2_sup (
        ${inputColsJoined}    
      ) VALUES (
        ${inputColsFiller}
      )`;

  const query2 = `
      INSERT IGNORE INTO tg_nt_audit_output_r2_1_sup (
        ${outputCols1Joined}    
      ) VALUES (
        ${outputCols1Filler}
      )`;

  await mysqlDB.query("BEGIN");

  for (const d of inputTableData) {
    // input has type text output has number
    // d.ac_num = parseInt(d.ac_num);
    if (!d.ac_num) d.ac_num = d.AC_num;
    if (!d.ac_name) d.ac_name = d.AC_name;
    if (!d.fa) d.fa = d.FA;
    if (!d.tl_id) d.tl_id = d.TL_ID;
    const tmp = superAuditInputCols.map((col) => d[col]);
    const tmp1 = superAuditOutputCols1.map((col) => d[col]);
    await mysqlDB.query(query1, tmp);
    await mysqlDB.query(query2, tmp1);
  }

  await mysqlDB.query("COMMIT");
};
