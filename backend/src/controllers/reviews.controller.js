const googleService = require('../services/google.service');
const cacheService = require('../services/cache.service');
const logger = require('../utils/logger');

exports.getReviews = async (req, res) => {
  try {
    const { placeId } = req.params;

    const cachedData = cacheService.get(placeId);
    if (cachedData) {
      logger.info(`Cached data for: ${placeId}`);
      return res.json(cachedData);
    }

    const reviewsData = await googleService.getPlaceDetails(placeId);
    cacheService.set(placeId, reviewsData);

    logger.info(`Fetched reviews for: ${placeId}`);
    res.json(reviewsData);

  } catch (error) {
    logger.error(`Get Reviews Error: ${error.message}`);
    res.status(500).json({ 
      error: 'Failed to fetch reviews', 
      message: error.message 
    });
  }
};

exports.searchPlace = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({ error: 'Search query is required' });
    }

    const results = await googleService.searchPlace(query);
    res.json(results);

  } catch (error) {
    logger.error(`Search Error: ${error.message}`);
    res.status(500).json({ error: 'Failed to search place' });
  }
};

exports.clearCache = async (req, res) => {
  try {
    const { placeId } = req.body;

    if (placeId) {
      cacheService.del(placeId);
      return res.json({ message: 'Cache cleared for place' });
    }

    cacheService.flush();
    res.json({ message: 'All cache cleared' });

  } catch (error) {
    logger.error(`Clear Cache Error: ${error.message}`);
    res.status(500).json({ error: 'Failed to clear cache' });
  }
};

exports.getCacheStats = async (req, res) => {
  try {
    const stats = cacheService.getStats();
    res.json(stats);
  } catch (error) {
    logger.error(`Cache Stats Error: ${error.message}`);
    res.status(500).json({ error: 'Failed to get stats' });
  }
};