const express = require('express');
const {
  getReviews,
  searchPlace,
  clearCache,
  getCacheStats
} = require('../controllers/reviews.controller');
const { validatePlaceId, validate } = require('../middleware/validator.middleware');
const { apiLimiter } = require('../middleware/rateLimiter.middleware');

const router = express.Router();

router.use(apiLimiter);
router.get('/search', searchPlace);
router.get('/:placeId', validatePlaceId, validate, getReviews);
router.post('/cache/clear', clearCache);
router.get('/cache/stats', getCacheStats);

module.exports = router;
