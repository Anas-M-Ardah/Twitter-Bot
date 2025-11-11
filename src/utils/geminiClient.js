const { GoogleGenerativeAI } = require('@google/generative-ai');
const chalk = require('chalk');

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

const API_CONFIG = {
  MAX_RETRIES: 5,
  INITIAL_DELAY: 2000,
  MAX_DELAY: 30000
};

async function generateTweet(prompt, retries = API_CONFIG.MAX_RETRIES, delay = API_CONFIG.INITIAL_DELAY) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text().trim();
  } catch (error) {
    console.error(chalk.red('Error generating tweet with Gemini:'), error);
    if (error.status === 503 && retries > 0) {
      const nextDelay = Math.min(delay * 2, API_CONFIG.MAX_DELAY);
      console.log(chalk.yellow(`Gemini API overloaded, retrying in ${delay}ms... (${retries} retries left)`));
      await new Promise(resolve => setTimeout(resolve, delay));
      return generateTweet(prompt, retries - 1, nextDelay);
    }
    throw error;
  }
}

module.exports = { generateTweet };