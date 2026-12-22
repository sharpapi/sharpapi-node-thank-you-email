const { version } = require('../package.json');

const statusUrl = 'https://sharpapi.com/api/v1/ecommerce/thank_you_email/job/status/abc';

function freshService() {
  let SharpApiThankYouEmailService;
  jest.isolateModules(() => {
    ({ SharpApiThankYouEmailService } = require('../src'));
  });
  const service = new SharpApiThankYouEmailService('test-api-key');
  const makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue({ data: { status_url: statusUrl } });
  return { service, makeRequest };
}

describe('SharpApiThankYouEmailService', () => {
  let warn;

  beforeEach(() => {
    warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    warn.mockRestore();
  });

  test('posts the product name to /ecommerce/thank_you_email and returns the status URL', async () => {
    const { service, makeRequest } = freshService();

    const result = await service.generateThankYouEmail('Wireless Headphones');

    expect(makeRequest).toHaveBeenCalledWith('POST', '/ecommerce/thank_you_email', { content: 'Wireless Headphones' });
    expect(result).toBe(statusUrl);
  });

  test('sends the optional language, max length, voice tone and context', async () => {
    const { service, makeRequest } = freshService();

    await service.generateThankYouEmail('Wireless Headphones', 'German', 250, 'friendly', 'Mention free returns');

    expect(makeRequest).toHaveBeenCalledWith('POST', '/ecommerce/thank_you_email', {
      content: 'Wireless Headphones',
      language: 'German',
      max_length: 250,
      voice_tone: 'friendly',
      context: 'Mention free returns',
    });
  });

  test('warns once that the endpoint stops working on 2027-06-16', async () => {
    const { service } = freshService();

    await service.generateThankYouEmail('Wireless Headphones');
    await service.generateThankYouEmail('Wireless Headphones');

    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls[0][0]).toContain('2027-06-16');
  });

  test('sends the package version in the User-Agent', () => {
    const { service } = freshService();

    expect(service.userAgent).toBe(`@sharpapi/sharpapi-node-thank-you-email/${version}`);
  });
});
