import {
  ThirdParty,
  ThirdPartyAbstract,
} from '@gitroom/nestjs-libraries/3rdparties/thirdparty.interface';

@ThirdParty({
  identifier: 'pollinations',
  title: 'Pollinations',
  description: 'Images for the reels.',
  plan: 'credits',
  planDetails: 'Each image spends credits (pollen) of your account.',
  guide: 'https://enter.pollinations.ai/keys',
  singleKey: true,
  fields: [],
})
export class PollinationsProvider extends ThirdPartyAbstract {
  async checkConnection(
    apiKey: string
  ): Promise<false | { name: string; username: string; id: string }> {
    const res = await fetch('https://gen.pollinations.ai/account/key', {
      headers: {
        Authorization: `Bearer ${apiKey}`,
      },
    });

    if (!res.ok) {
      return false;
    }

    return {
      name: 'Pollinations',
      username: 'pollinations',
      // one key per organization: adding it again replaces the old one
      id: 'pollinations',
    };
  }

  async sendData(): Promise<string> {
    throw new Error('Pollinations provider does not support sendData');
  }
}
