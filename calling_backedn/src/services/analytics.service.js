import Session from '../models/session.model.js';

export const getUserProductivity = async (userId, startDate, endDate) => {
  return await Session.aggregate([
    {
      $match: {
        user: userId,
        loginTime: { $gte: startDate, $lte: endDate }
      }
    },
    {
      $group: {
        _id: null,
        totalWorkDuration: { $sum: '$totalWorkDuration' },
        totalBreakDuration: { $sum: '$totalBreakDuration' },
        averageWorkDuration: { $avg: '$totalWorkDuration' },
        sessionCount: { $sum: 1 }
      }
    }
  ]);
};