import {
  ThirdParty,
  ThirdPartyAbstract,
} from '@gitroom/nestjs-libraries/3rdparties/thirdparty.interface';

@ThirdParty({
  identifier: 'youtube-data',
  title: 'YouTube (reading)',
  description: 'To find the Shorts of your niche. It does not publish.',
  plan: 'limited',
  planDetails: '10,000 units a day.',
  guide: 'https://console.cloud.google.com/apis/credentials',
  singleKey: true,
  fields: [],
})
export class YoutubeDataProvider extends ThirdPartyAbstract {
  async checkConnection(
    apiKey: string
  ): Promise<false | { name: string; username: string; id: string }> {
    const res = await fetch(
      'https://www.googleapis.com/youtube/v3/i18nLanguages?part=snippet',
      {
        // not in the address, so it never ends in a log
        headers: {
          'X-goog-api-key': apiKey,
        },
      }
    );

    if (!res.ok) {
      return false;
    }

    return {
      name: 'YouTube (reading)',
      username: 'youtube-data',
      // one key per organization: adding it again replaces the old one
      id: 'youtube-data',
    };
  }

  async sendData(): Promise<string> {
    throw new Error('YouTube (reading) provider does not support sendData');
  }
}
