try {
  require('dotenv').config();
  const express = require('express');
  const axios = require('axios');
  const app = express();
  const port = process.env.PORT || 3000;

  // Log to confirm server is starting
  console.log('Starting server...');

  // Verify PIXABAY_API_KEY
  const apiKey = process.env.PIXABAY_API_KEY;
  if (!apiKey) {
    throw new Error('PIXABAY_API_KEY is not defined in .env');
  }
  console.log('PIXABAY_API_KEY loaded successfully');

  // Array to store recent searches (in-memory for demo)
  const recentSearches = [];

  // Middleware to serve static files
  app.use(express.static('public'));

  // Route for image search
  app.get('/query/:search', async (req, res) => {
    const searchTerm = req.params.search;
    const page = req.query.page || 1;
    const url = `https://pixabay.com/api/?key=${apiKey}&q=${encodeURIComponent(searchTerm)}&page=${page}&per_page=10`;

    try {
      const response = await axios.get(url);
      const images = response.data.hits.map(hit => ({
        url: hit.webformatURL,
        description: hit.tags,
        page_url: hit.pageURL
      }));

      // Store search term in recent searches (limit to 10)
      if (recentSearches.length >= 10) recentSearches.shift();
      recentSearches.push({ term: searchTerm, when: new Date().toISOString() });

      res.json(images);
    } catch (error) {
      console.error('Error in /query route:', error.message);
      res.status(500).json({ error: 'Failed to fetch images' });
    }
  });

  // Route for recent searches
  app.get('/recent', (req, res) => {
    res.json(recentSearches);
  });

  // Start server
  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });
} catch (error) {
  console.error('Server failed to start:', error.message);
  process.exit(1);
}