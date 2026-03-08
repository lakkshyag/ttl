const axios = require('axios');

// Simple in-memory cache to save API quota
const videoCache = new Map();

exports.searchYouTube = async (req, res) => {
  const { query } = req.query;
  const apiKey = process.env.YOUTUBE_API_KEY;

  if (!query) return res.status(400).json({ error: "Search query is required" });
  if (!apiKey) {
    // FALLBACK FOR TESTING WITHOUT API KEY
    console.warn("YouTube API Key missing. Returning placeholder video.");
    return res.json({ videoId: "dQw4w9WgXcQ" }); // (Rick Roll)
  }

  // 1. Check Cache
  if (videoCache.has(query)) {
    return res.json({ videoId: videoCache.get(query) });
  }

  try {
    // 2. Fetch from Google
    const response = await axios.get('https://www.googleapis.com/youtube/v3/search', {
      params: {
        part: 'snippet',
        q: `${query} educational tutorial`,
        maxResults: 3,
        type: 'video',
        videoEmbeddable: 'true',
        key: apiKey
      }
    });

    const videoId = response.data.items[0]?.id?.videoId;

    if (!videoId) {
      return res.status(404).json({ error: "No relevant video found" });
    }

    // 3. Save to Cache & Return
    videoCache.set(query, videoId);
    res.json({ videoId });
  } catch (error) {
    console.error("YouTube Controller Error:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to fetch video from YouTube" });
  }
};