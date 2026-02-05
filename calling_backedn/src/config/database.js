import mongoose from "mongoose";
import logger from "../utils/logger.js";
import mysql from "mysql2/promise";

const connectDB = async () => {
  try {
    const mysqlUri = process.env.MYSQL_URI;
    const dhruvMysqlUri = process.env.DHRUV_MYSQL_URI;
    const mongodbConnection = await mongoose.connect(process.env.MONGODB_URI);
    logger.info(`STLX MongoDB Connected: ${mongodbConnection.connection.host}`);
    global.mysqlDB = await mysql.createPool({
      host: mysqlUri,
      port: process.env.MYSQL_PORT,
      user: process.env.MYSQL_USER,
      password: process.env.MYSQL_PASSWORD,
      database: process.env.MYSQL_DATABASE,
      waitForConnections: true,
    });
    logger.info(`STLX MySQL Connected: ${mysqlUri}`);

    global.dhruvMysqlDB = await mysql.createPool({
      host: dhruvMysqlUri,
      port: process.env.DHRUV_MYSQL_PORT,
      user: process.env.DHRUV_MYSQL_USER,
      password: process.env.DHRUV_MYSQL_PASSWORD,
      database: process.env.DHRUV_MYSQL_DATABASE,
      waitForConnections: true,
    });
    logger.info(`DHRUV MySQL Connected: ${dhruvMysqlUri}`);
  } catch (error) {
    logger.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
