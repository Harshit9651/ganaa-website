const express = require('express');
const {
  createConsultation,
  getConsultations,
  getConsultation,
  updateConsultation,
  updateLeadStatus,
  deleteConsultation,
  getStats
} = require('../controllers/consultations.controller');
const { validateConsultation, validate } = require('../middleware/validator.middleware');
const { formLimiter, apiLimiter } = require('../middleware/rateLimiter.middleware');

const router = express.Router();

router.post('/', formLimiter, validateConsultation, validate, createConsultation);
router.get('/', apiLimiter, getConsultations);
router.get('/stats', apiLimiter, getStats);
router.get('/:id', apiLimiter, getConsultation);
router.patch('/:id', apiLimiter, updateConsultation);
router.patch('/:id/lead-status', apiLimiter, updateLeadStatus);
router.delete('/:id', apiLimiter, deleteConsultation);

module.exports = router;