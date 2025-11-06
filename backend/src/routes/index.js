const express = require('express');
const reviewsRoutes = require('./reviews.routes');
const consultationsRoutes = require('./consultations.routes');
const authRoutes = require('./auth.routes');

const router = express.Router();

router.use('/reviews', reviewsRoutes);
router.use('/consultations', consultationsRoutes);
router.use('/auth', authRoutes);

module.exports = router;
