import Session from '../models/session.model.js';
import Response from '../models/response.model.js';
import logger from '../utils/logger.js';

export const logAuditEvent = async (userId, action, details) => {
  try {
    const event = {
      timestamp: new Date(),
      userId,
      action,
      details,
      ip: details.ip,
      userAgent: details.userAgent
    };
    
    logger.info('Audit event logged', event);
    return event;
  } catch (error) {
    logger.error(`Audit logging error: ${error.message}`);
    throw error;
  }
};

export const getUserAuditTrail = async (userId, startDate, endDate) => {
  const sessions = await Session.find({
    user: userId,
    loginTime: { $gte: startDate, $lte: endDate }
  }).sort('-loginTime');

  const responses = await Response.find({
    user: userId,
    createdAt: { $gte: startDate, $lte: endDate }
  }).populate('survey', 'title');

  return {
    sessions: sessions.map(session => ({
      loginTime: session.loginTime,
      logoutTime: session.logoutTime,
      totalWorkDuration: session.totalWorkDuration,
      totalBreakDuration: session.totalBreakDuration,
      breaks: session.breaks
    })),
    surveyResponses: responses.map(response => ({
      surveyTitle: response.survey.title,
      submittedAt: response.createdAt,
      duration: response.totalDuration
    }))
  };
};