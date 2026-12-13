import {
  ThirdParty,
  ThirdPartyAbstract,
  parseFields,
} from '@gitroom/nestjs-libraries/3rdparties/thirdparty.interface';
import { ListBucketsCommand, S3Client } from '@aws-sdk/client-s3';

@ThirdParty({
  identifier: 'supabase',
  title: 'Supabase',
  description: 'Keeps the videos of the reels until they are published.',
  plan: 'limited',
  planDetails:
    '1 GB of files and 5 GB of downloads a month. Pro from $25 a month.',
  guide: 'https://supabase.com/docs/guides/storage/s3/authentication',
  singleKey: true,
  fields: [
    {
      name: 'endpoint',
      description: 'S3 endpoint',
      type: 'text',
      placeholder: 'https://PROJECT.storage.supabase.co/storage/v1/s3',
    },
    {
      name: 'region',
      description: 'Region',
      type: 'text',
      placeholder: 'us-east-1',
    },
    {
      name: 'accessKeyId',
      description: 'Access key ID',
      type: 'text',
      placeholder: 'SUPABASE_ACCESS_KEY_ID',
    },
    {
      name: 'secretAccessKey',
      description: 'Secret access key',
      type: 'password',
      placeholder: 'SUPABASE_SECRET_ACCESS_KEY',
    },
    {
      name: 'publicUrl',
      description: 'Public address of the files',
      type: 'text',
      placeholder:
        'https://PROJECT.supabase.co/storage/v1/object/public/BUCKET',
    },
  ],
})
export class SupabaseProvider extends ThirdPartyAbstract {
  async checkConnection(
    apiKey: string
  ): Promise<false | { name: string; username: string; id: string }> {
    const { endpoint, region, accessKeyId, secretAccessKey, publicUrl } =
      parseFields(apiKey);

    // the server calls the endpoint, so only the ones of Supabase are allowed
    if (
      !/^https:\/\/[a-z0-9-]+(\.storage)?\.supabase\.co\/storage\/v1\/s3\/?$/.test(
        endpoint
      ) ||
      !/^https:\/\/\S+$/.test(publicUrl)
    ) {
      return false;
    }

    try {
      await new S3Client({
        endpoint,
        region,
        forcePathStyle: true,
        credentials: {
          accessKeyId,
          secretAccessKey,
        },
      }).send(new ListBucketsCommand({}));
    } catch (err) {
      return false;
    }

    return {
      name: 'Supabase',
      username: 'supabase',
      // one key per organization: adding it again replaces the old one
      id: 'supabase',
    };
  }

  async sendData(): Promise<string> {
    throw new Error('Supabase provider does not support sendData');
  }
}
