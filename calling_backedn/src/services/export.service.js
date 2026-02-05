import {json2csv} from 'json-2-csv';

export const exportSurveyData = async (surveyId, format = 'json') => {
  const survey = await Survey.findById(surveyId);
  const responses = await Response.find({ survey: surveyId })
    .populate('user', 'name email')
    .lean();

  const formattedData = responses.map(response => ({
    respondentName: response.user.name,
    respondentEmail: response.user.email,
    submissionDate: response.createdAt,
    duration: response.totalDuration,
    answers: response.answers.map(answer => ({
      question: survey.questions.find(q => q._id.equals(answer.question)).text,
      answer: answer.answer
    }))
  }));

  if (format === 'csv') {
    // const parser = new Parser({
    //   flatten: true
    // });
    // return parser.parse(formattedData);
    return json2csv(formattedData)
  }

  return formattedData;
};

export const exportUserActivity = async (userId, startDate, endDate) => {
  const activities = await Session.find({
    user: userId,
    loginTime: { $gte: startDate, $lte: endDate }
  }).lean();

  return activities.map(activity => ({
    loginTime: activity.loginTime,
    logoutTime: activity.logoutTime,
    totalWorkDuration: activity.totalWorkDuration,
    totalBreakDuration: activity.totalBreakDuration,
    breaks: activity.breaks
  }));
};