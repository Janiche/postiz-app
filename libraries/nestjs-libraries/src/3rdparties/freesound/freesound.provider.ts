import {
  ThirdParty,
  ThirdPartyAbstract,
} from '@gitroom/nestjs-libraries/3rdparties/thirdparty.interface';

@ThirdParty({
  identifier: 'freesound',
  title: 'Freesound',
  description: 'Sound effects for the reels.',
  plan: 'free',
  planDetails: 'Free for non-commercial use.',
  guide: 'https://freesound.org/apiv2/apply/',
  singleKey: true,
  fields: [],
})
export class FreesoundProvider extends ThirdPartyAbstract {
  async checkConnection(
    apiKey: string
  ): Promise<false | { name: string; username: string; id: string }> {
    const res = await fetch(
      'https://freesound.org/apiv2/search/text/?query=rain&page_size=1',
      {
        headers: {
          Authorization: `Token ${apiKey}`,
        },
      }
    );

    if (!res.ok) {
      return false;
    }

    return {
      name: 'Freesound',
      username: 'freesound',
      // one key per organization: adding it again replaces the old one
      id: 'freesound',
    };
  }

  async sendData(): Promise<string> {
    throw new Error('Freesound provider does not support sendData');
  }
}
