const { generateTweet } = require('./geminiClient');
const TwitterBot = require('./TwitterBot');

exports.handler = async (event, context) => {
  console.log('Testing Gemini tweet generation');
  try {
    const prompt = 'Generate a test tweet about AI under 280 characters with a link.';
    const tweet = await generateTweet(prompt);
    console.log('Generated tweet:', tweet);
    const isValid = TwitterBot.validateTweet(tweet);
    console.log('Is valid:', isValid);
    return { statusCode: 200, body: JSON.stringify({ tweet, isValid }) };
  } catch (error) {
    console.error('Test error:', error);
    return { statusCode: 500, body: JSON.stringify({ error: error.message }) };
  }
};