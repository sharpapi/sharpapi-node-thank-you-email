const { SharpApiCoreService, SharpApiJobTypeEnum } = require('@sharpapi/sharpapi-node-core');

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
    super(apiKey, apiBaseUrl, '@sharpapi/sharpapi-node-thank-you-email/1.0.1');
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
   */
  async generateThankYouEmail(productName, language = null, maxLength = null, voiceTone = null, context = null) {
    const data = { content: productName };
    if (language) data.language = language;
    if (maxLength) data.max_length = maxLength;
    if (voiceTone) data.voice_tone = voiceTone;
    if (context) data.context = context;

    const response = await this.makeRequest('POST', SharpApiJobTypeEnum.ECOMMERCE_THANK_YOU_EMAIL.url, data);
    return this.parseStatusUrl(response);
  }
}

module.exports = { SharpApiThankYouEmailService };