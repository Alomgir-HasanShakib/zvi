import winston from "winston";

const cronLogger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: "cron.log" }), // Separate cron log file
    new winston.transports.File({ filename: "cron-error.log", level: "error" }), // Separate cron error log file
    new winston.transports.File({ filename: "combined.log" }),
  ],
});

if (process.env.NODE_ENV !== "production") {
  cronLogger.add(
    new winston.transports.Console({
      format: winston.format.simple(),
    })
  );
}

export default cronLogger;
