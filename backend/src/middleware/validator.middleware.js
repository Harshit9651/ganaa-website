const { body, param, validationResult } = require('express-validator');

exports.validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

exports.validateConsultation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 100 }).withMessage('Name must be 2-100 characters'),
  
  body('email')
    .optional({ checkFalsy: true })
    .trim()
    .isEmail().withMessage('Please provide a valid email')
    .normalizeEmail(),
  
  body('mobile')
    .trim()
    .notEmpty().withMessage('Mobile number is required')
    .isString().withMessage('Mobile must be a string'),
  
  body('countryCode')
    .trim()
    .notEmpty().withMessage('Country code is required')
    .isString().withMessage('Country code must be a string'),
  
  body('message')
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 1000 }).withMessage('Message must not exceed 1000 characters'),
  
  body('pageUrl')
    .optional({ checkFalsy: true })
    .trim()
    .isString().withMessage('Page URL must be a string'),
  
  body('recaptcha')
    .optional({ checkFalsy: true })
];


exports.validatePlaceId = [
  param('placeId')
    .trim()
    .notEmpty().withMessage('Place ID is required')
    .isLength({ min: 10 }).withMessage('Invalid Place ID format'),
];
