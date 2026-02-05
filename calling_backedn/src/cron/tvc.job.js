import { tvcInputCols, tvcOutputColsOriginal } from "../models/tvc.cols.js";

export const pullTvcData = async () => {
  await mysqlDB.query("BEGIN");

  const [inputTableData] = await dhruvMysqlDB.query(
    "SELECT * FROM tele_input_tg_nt_r2"
  );

  const tvcInputColsJoined = tvcInputCols.join(",");
  const tvcInputColsFiller = [...tvcInputCols].fill("?").join(",");

  const query = `
    INSERT IGNORE INTO tele_input_tg_nt_r2 (
        ${tvcInputColsJoined}    
    ) VALUES (
        ${tvcInputColsFiller}
    )`;

  for (const d of inputTableData) {
    const tmp = tvcInputCols.map((col) => d[col]);
    await mysqlDB.query(query, tmp);
  }

  await mysqlDB.query("COMMIT");
};

export const pushTvcData = async () => {
  const dumping_date = new Date();

  await mysqlDB.query("BEGIN");
  await dhruvMysqlDB.query("BEGIN");

  const [outputTableData] = await mysqlDB.query(
    `SELECT * FROM tele_output_tg_nt_r2 WHERE pushed = false AND tvc_status="COMPLETED"`
  );

  const tvcOutputColsJoined = tvcOutputColsOriginal.join(",");
  const tvcOutputColsFiller = [...tvcOutputColsOriginal].fill("?").join(",");

  const query = `
    INSERT IGNORE INTO tele_output_tg_nt_r2 (
      ${tvcOutputColsJoined}    
    ) VALUES (
      ${tvcOutputColsFiller}
    )`;

  for (const d of outputTableData) {
    d.dumping_date = dumping_date;
    const tmp = tvcOutputColsOriginal.map((col) => d[col]);
    await dhruvMysqlDB.query(query, tmp);
    // await mysqlDB.query(
    //   "UPDATE tele_output_tg_nt_r2 SET dumping_date = ?, pushed = true WHERE submission_id = ?",
    //   [d.dumping_date, d.submission_id]
    // );
    await mysqlDB.query(
      "UPDATE tele_output_tg_nt_r2 SET pushed = true WHERE submission_id = ?",
      [d.submission_id]
    );
  }

  await dhruvMysqlDB.query("COMMIT");
  await mysqlDB.query("COMMIT");
};
