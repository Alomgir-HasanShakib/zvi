
export function formatResponses(
  questions,
  responses,
) {
  return questions.map((question) => {
    const questionId = question.Column2 || '';
    const options = [];
    
    // if (responses[`${questionId}_Column13`]) {
    //   options.push({
    //     label: 'Question Option',
    //     value: responses[`${questionId}_Column13`]
    //   });
    // }

    if (responses[`${questionId}_Column13`]) {
      options.push({
        label: 'Answers Option 1',
        value: responses[`${questionId}_Column13`]
      });
    }
    
    if (responses[`${questionId}_Column14`]) {
      options.push({
        label: 'Answers Option 2',
        value: responses[`${questionId}_Column14`]
      });
    }
    
    if (responses[`${questionId}_Column15`]) {
      options.push({
        label: 'Answers Option 3',
        value: responses[`${questionId}_Column15`]
      });
    }

    return {
      questionText: question.Column1,
      questionId,
      options,
      additionalNotes: responses[`${questionId}_input`] || ''
    };
  });
}

export function downloadResponses(formattedResponses) {
  const content = formattedResponses.map(response => {
    const optionsText = response.options
      .map(opt => `${opt.label}: ${opt.value}`)
      .join('\n');
    
    return `Question: ${response.questionText}\n${optionsText}\nAdditional Notes: ${response.additionalNotes}\n-------------------\n`;
  }).join('\n');

  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `survey-responses-${new Date().toISOString()}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}