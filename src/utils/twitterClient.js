const { TwitterApi } = require("twitter-api-v2");
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '../../.env') });

//------------------------------ FOR TESTING PURPOSES ------------------------------
// Check if environment variables are loaded correctly
// console.log('API_KEY:', process.env.API_KEY);
// console.log('API_SECRET:', process.env.API_SECRET);
// console.log('ACCESS_TOKEN:', process.env.ACCESS_TOKEN);
// console.log('ACCESS_SECRET:', process.env.ACCESS_SECRET);
// console.log('BEARER_TOKEN:', process.env.BEARER_TOKEN);

let twitterClient = null;
let twitterBearer = null;

try {
  if (process.env.API_KEY && process.env.API_SECRET && process.env.ACCESS_TOKEN && process.env.ACCESS_SECRET) {
    const client = new TwitterApi({
      appKey: process.env.API_KEY,
      appSecret: process.env.API_SECRET,
      accessToken: process.env.ACCESS_TOKEN,
      accessSecret: process.env.ACCESS_SECRET,
    });
    twitterClient = client.readWrite;
  } else {
    console.warn('Twitter API credentials not found. Twitter functionality will be disabled.');
  }

  if (process.env.BEARER_TOKEN) {
    const bearer = new TwitterApi(process.env.BEARER_TOKEN);
    twitterBearer = bearer.readOnly;
  } else {
    console.warn('Twitter Bearer token not found. Read-only functionality will be disabled.');
  }
} catch (error) {
  console.error('Error initializing Twitter clients:', error.message);
}

// Check if clients are properly initialized
if (!twitterClient || !twitterBearer) {
  console.error('Error initializing Twitter clients');
} else {
  console.log('Twitter clients initialized successfully');
}

module.exports = { twitterClient, twitterBearer };
