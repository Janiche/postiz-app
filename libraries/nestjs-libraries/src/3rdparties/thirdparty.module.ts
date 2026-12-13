import { Global, Module } from '@nestjs/common';
import { HeygenProvider } from '@gitroom/nestjs-libraries/3rdparties/heygen/heygen.provider';
import { ReelFarmProvider } from '@gitroom/nestjs-libraries/3rdparties/reelfarm/reelfarm.provider';
import { HubspotProvider } from '@gitroom/nestjs-libraries/3rdparties/hubspot/hubspot.provider';
import { FishAudioProvider } from '@gitroom/nestjs-libraries/3rdparties/fishaudio/fishaudio.provider';
import { PollinationsProvider } from '@gitroom/nestjs-libraries/3rdparties/pollinations/pollinations.provider';
import { CloudflareProvider } from '@gitroom/nestjs-libraries/3rdparties/cloudflare/cloudflare.provider';
import { SupabaseProvider } from '@gitroom/nestjs-libraries/3rdparties/supabase/supabase.provider';
import { FreesoundProvider } from '@gitroom/nestjs-libraries/3rdparties/freesound/freesound.provider';
import { YoutubeDataProvider } from '@gitroom/nestjs-libraries/3rdparties/youtube-data/youtube-data.provider';
import { BufferProvider } from '@gitroom/nestjs-libraries/3rdparties/buffer/buffer.provider';
import { ThirdPartyManager } from '@gitroom/nestjs-libraries/3rdparties/thirdparty.manager';

@Global()
@Module({
  providers: [
    HeygenProvider,
    ReelFarmProvider,
    HubspotProvider,
    FishAudioProvider,
    PollinationsProvider,
    CloudflareProvider,
    SupabaseProvider,
    FreesoundProvider,
    YoutubeDataProvider,
    BufferProvider,
    ThirdPartyManager,
  ],
  get exports() {
    return this.providers;
  },
})
export class ThirdPartyModule {}
