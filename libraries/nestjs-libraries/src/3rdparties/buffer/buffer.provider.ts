import {
  ThirdParty,
  ThirdPartyAbstract,
} from '@gitroom/nestjs-libraries/3rdparties/thirdparty.interface';

@ThirdParty({
  identifier: 'buffer',
  title: 'Buffer',
  description: 'To read the posts you scheduled and published with Buffer.',
  plan: 'limited',
  planDetails:
    'The free plan gives 1 key, 10 scheduled posts per channel and 600 requests a day.',
  guide: 'https://publish.buffer.com/settings/api',
  singleKey: true,
  fields: [],
})
export class BufferProvider extends ThirdPartyAbstract {
  async checkConnection(
    apiKey: string
  ): Promise<false | { name: string; username: string; id: string }> {
    const res = await fetch('https://api.buffer.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({ query: '{ account { id email } }' }),
    });

    if (!res.ok) {
      return false;
    }

    // GraphQL can answer 200 with errors
    const { data } = await res.json();
    if (!data?.account?.id) {
      return false;
    }

    return {
      name: 'Buffer',
      username: 'buffer',
      // one key per organization: adding it again replaces the old one
      id: 'buffer',
    };
  }

  async sendData(): Promise<string> {
    throw new Error('Buffer provider does not support sendData');
  }
}
