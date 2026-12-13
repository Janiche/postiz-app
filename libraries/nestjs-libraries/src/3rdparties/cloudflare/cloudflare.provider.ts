import {
  ThirdParty,
  ThirdPartyAbstract,
  parseFields,
} from '@gitroom/nestjs-libraries/3rdparties/thirdparty.interface';

@ThirdParty({
  identifier: 'cloudflare',
  title: 'Cloudflare',
  description: 'Backup images for the reels, with Workers AI.',
  plan: 'limited',
  planDetails: '10,000 neurons a day. More needs the Workers Paid plan.',
  guide: 'https://dash.cloudflare.com/profile/api-tokens',
  singleKey: true,
  fields: [
    {
      name: 'accountId',
      description: 'Account ID',
      type: 'text',
      placeholder: 'CLOUDFLARE_ACCOUNT_ID',
    },
    {
      name: 'apiToken',
      description: 'API Token',
      type: 'password',
      placeholder: 'CLOUDFLARE_API_TOKEN',
    },
  ],
})
export class CloudflareProvider extends ThirdPartyAbstract {
  async checkConnection(
    apiKey: string
  ): Promise<false | { name: string; username: string; id: string }> {
    const { accountId, apiToken } = parseFields(apiKey);

    // it goes in the path of the request
    if (!/^[a-f0-9]{32}$/i.test(accountId)) {
      return false;
    }

    const res = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/models/search?per_page=1`,
      {
        headers: {
          Authorization: `Bearer ${apiToken}`,
        },
      }
    );

    if (!res.ok) {
      return false;
    }

    return {
      name: 'Cloudflare',
      username: 'cloudflare',
      // one key per organization: adding it again replaces the old one
      id: 'cloudflare',
    };
  }

  async sendData(): Promise<string> {
    throw new Error('Cloudflare provider does not support sendData');
  }
}
