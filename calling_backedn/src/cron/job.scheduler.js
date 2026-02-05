import cron from "node-cron";
import cronLogger from "../utils/cron.logger.js";
import { pullSurveyData, pushSurveyData } from "./survey.job.js";
import { pullTimes, pushTimes } from "./cron-time.config.js";
import { pullTvcData, pushTvcData } from "./tvc.job.js";
import { pullSuperAuditData, pushSuperAuditData } from "./super-audit.job.js";

const pullData = async () => {
  try {
    await pullSurveyData();
    await pullTvcData();
    // await pullSuperAuditData();
  } catch (e) {
    cronLogger.error(e);
  }
};

const pushData = async () => {
  try {
    await pushSurveyData();
    await pushTvcData();
    // await pushSuperAuditData();
  } catch (e) {
    cronLogger.error(e);
  }
};

const runJobScheduler = async () => {
  cronLogger.info("Cron jobs scheduler started");

  pullTimes.forEach((pullTime) => {
    cronLogger.info("Job pull-data scheduled for timeConfig: " + pullTime);
    cron.schedule(pullTime, () => {
      cronLogger.info("Running task pull-data for timeConfig: " + pullTime);
      pullData();
    });
  });
  cronLogger.info("All pull-data jobs scheduled");

  pushTimes.forEach((pushTime) => {
    cronLogger.info("Job push-data scheduled for timeConfig: " + pushTime);
    cron.schedule(pushTime, () => {
      cronLogger.info("Running task push-data for timeConfig: " + pushTime);
      pushData();
    });
  });
  cronLogger.info("All push-data jobs scheduled");

  cronLogger.info("Cron jobs scheduled");
};

export default runJobScheduler;
