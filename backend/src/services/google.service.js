const axios = require('axios');
const logger = require('../utils/logger');

class GoogleService {
  constructor() {
    this.baseURL = 'https://maps.googleapis.com/maps/api/place';
    this.apiKey = process.env.GOOGLE_PLACES_API_KEY;
  }

  async getPlaceDetails(placeId) {
    try {
      const response = await axios.get(`${this.baseURL}/details/json`, {
        params: {
          place_id: placeId,
          fields: 'name,rating,user_ratings_total,reviews,photos',
          key: this.apiKey,
        },
        timeout: 10000
      });

      if (response.data.status !== 'OK') {
        throw new Error(
          `Google API Error: ${response.data.status} - ${response.data.error_message || 'Unknown error'}`
        );
      }

      const result = response.data.result;
      
      return {
        name: result.name,
        rating: result.rating,
        totalReviews: result.user_ratings_total,
        reviews: result.reviews ? result.reviews.slice(0, 7) : [],
        photos: result.photos ? result.photos.slice(0, 5) : []
      };

    } catch (error) {
      logger.error(`Google Service Error: ${error.message}`);
      throw error;
    }
  }

  async searchPlace(query) {
    try {
      const response = await axios.get(`${this.baseURL}/findplacefromtext/json`, {
        params: {
          input: query,
          inputtype: 'textquery',
          fields: 'place_id,name,formatted_address',
          key: this.apiKey,
        },
      });

      if (response.data.status !== 'OK') {
        throw new Error(`Google API Error: ${response.data.status}`);
      }

      return response.data.candidates;
    } catch (error) {
      logger.error(`Google Search Error: ${error.message}`);
      throw error;
    }
  }
}

module.exports = new GoogleService();
