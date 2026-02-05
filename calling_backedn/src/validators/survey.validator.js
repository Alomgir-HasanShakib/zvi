import { body } from 'express-validator';

export const createSurveyValidator = [
  body('title').notEmpty().withMessage('Survey title is required'),
  body('states').isArray().withMessage('States must be an array'),
  body('questions').isArray().withMessage('Questions must be an array'),
  body('questions.*.text').notEmpty().withMessage('Question text is required'),
  body('questions.*.type').isIn(['multiple_choice', 'single_choice', 'text', 'rating', 'numeric'])
    .withMessage('Invalid question type')
];