import { successResponse, errorResponse } from '../utils/response.js';
import * as analyticsService from '../services/analytics.service.js';

export const getSurveyStats = async (req, res) => {
  try {
    const { surveyId } = req.params;
    const analytics = await analyticsService.getSurveyAnalytics(surveyId);
    successResponse(res, analytics);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

export const getProductivityStats = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const stats = await analyticsService.getUserProductivity(
      req.user.id,
      new Date(startDate),
      new Date(endDate)
    );
    successResponse(res, stats);
  } catch (error) {
    errorResponse(res, error.message);
  }
};