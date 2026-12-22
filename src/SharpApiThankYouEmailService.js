const { SharpApiCoreService } = require('@sharpapi/sharpapi-node-core');
const { name, version } = require('../package.json');

const SUNSET_DATE = '2027-06-16';
let deprecationWarned = false;

function warnDeprecated() {
  if (deprecationWarned) return;
  deprecationWarned = true;
  console.warn(`[${name}] This SharpAPI endpoint is deprecated and stops working on ${SUNSET_DATE}.`);
}

/**
 * Service for generating thank you emails using SharpAPI.com
 */
class SharpApiThankYouEmailService extends SharpApiCoreService {
  /**
   * Creates a new SharpApiThankYouEmailService instance
   * @param {string} apiKey - Your SharpAPI API key
   * @param {string} [apiBaseUrl='https://sharpapi.com/api/v1'] - API base URL
   */
  constructor(apiKey, apiBaseUrl = 'https://sharpapi.com/api/v1') {
    super(apiKey, apiBaseUrl, `${name}/${version}`);
  }

  /**
   * Generates a personalized thank-you email to the customer after the purchase.
   * The response content does not contain the title, greeting or sender info at the end,
   * so you can personalize the rest of the email easily.
   *
   * @param {string} productName
   * @param {string|null} language
   * @param {number|null} maxLength
   * @param {string|null} voiceTone
   * @param {string|null} context
   * @returns {Promise<string>} - The status URL.
   * @deprecated The endpoint stops working on 2027-06-16.
   */
  async generateThankYouEmail(productName, language = null, maxLength = null, voiceTone = null, context = null) {
    warnDeprecated();
    const data = { content: productName };
    if (language) data.language = language;
    if (maxLength) data.max_length = maxLength;
    if (voiceTone) data.voice_tone = voiceTone;
    if (context) data.context = context;

    const response = await this.makeRequest('POST', '/ecommerce/thank_you_email', data);
    return this.parseStatusUrl(response);
  }
}

module.exports = { SharpApiThankYouEmailService };