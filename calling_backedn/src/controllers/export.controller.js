import { successResponse, errorResponse } from '../utils/response.js';
import * as exportService from '../services/export.service.js';

export const exportSurveyData = async (req, res) => {
  try {
    const { surveyId } = req.params;
    const { format = 'json' } = req.query;
    
    const data = await exportService.exportSurveyData(surveyId, format);
    
    if (format === 'csv') {
      res.header('Content-Type', 'text/csv');
      res.attachment(`survey-export-${surveyId}.csv`);
    }
    
    successResponse(res, data);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

export const exportUserActivity = async (req, res) => {
  try {
    const { userId } = req.params;
    const { startDate, endDate } = req.query;
    
    const data = await exportService.exportUserActivity(
      userId,
      new Date(startDate),
      new Date(endDate)
    );
    
    successResponse(res, data);
  } catch (error) {
    errorResponse(res, error.message);
  }
};