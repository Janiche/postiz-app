import {
  ThirdParty,
  ThirdPartyAbstract,
} from '@gitroom/nestjs-libraries/3rdparties/thirdparty.interface';

@ThirdParty({
  identifier: 'fishaudio',
  title: 'Fish Audio',
  description: 'Voices for the reels.',
  plan: 'limited',
  planDetails:
    's3-pro-free costs nothing, under fair use. The normal models are paid per use.',
  guide: 'https://fish.audio/app/api-keys/',
  singleKey: true,
  fields: [],
})
export class FishAudioProvider extends ThirdPartyAbstract {
  async checkConnection(
    apiKey: string
  ): Promise<false | { name: string; username: string; id: string }> {
    const res = await fetch('https://api.fish.audio/apikey/self', {
      headers: {
        Authorization: `Bearer ${apiKey}`,
      },
    });

    if (!res.ok) {
      return false;
    }

    return {
      name: 'Fish Audio',
      username: 'fishaudio',
      // one key per organization: adding it again replaces the old one
      id: 'fishaudio',
    };
  }

  async sendData(): Promise<string> {
    throw new Error('Fish Audio provider does not support sendData');
  }
}
