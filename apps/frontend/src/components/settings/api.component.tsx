'use client';

import { useState } from 'react';
import clsx from 'clsx';
import { useT } from '@gitroom/react/translation/get.transation.service.client';
import { useVariables } from '@gitroom/react/helpers/variable.context';
import { Input } from '@gitroom/react/form/input';
import { Button } from '@gitroom/react/form/button';
import { PlatformIcon } from '@gitroom/frontend/components/ui/platform.icon.component';
import { CopyButton } from '@gitroom/frontend/components/public-api/public.component';

interface Network {
  identifier: string;
  name: string;
  // where its app is created and the documentation to do it
  portal?: string;
  guide?: string;
  callbacks: string[];
  // the network refuses an http return address, so a local install comes back
  // through redirectmeto.com, the same way its provider does
  httpsOnly?: boolean;
  // without any, the account is all that is asked when the channel is added
  fields: { label: string; translationKey: string; env: string }[];
}

const networks: Network[] = [
  {
    identifier: 'instagram-standalone',
    name: 'Instagram',
    portal: 'Meta for Developers',
    guide:
      'https://developers.facebook.com/docs/instagram-platform/create-an-instagram-app/',
    callbacks: ['instagram-standalone'],
    httpsOnly: true,
    fields: [
      {
        label: 'Client ID',
        translationKey: 'client_id',
        env: 'INSTAGRAM_APP_ID',
      },
      {
        label: 'Client Secret',
        translationKey: 'client_secret',
        env: 'INSTAGRAM_APP_SECRET',
      },
    ],
  },
  {
    identifier: 'tiktok',
    name: 'TikTok',
    portal: 'TikTok for Developers',
    guide: 'https://developers.tiktok.com/docs/en/add-a-sandbox',
    callbacks: ['tiktok'],
    httpsOnly: true,
    fields: [
      {
        label: 'Client ID',
        translationKey: 'client_id',
        env: 'TIKTOK_CLIENT_ID',
      },
      {
        label: 'Client Secret',
        translationKey: 'client_secret',
        env: 'TIKTOK_CLIENT_SECRET',
      },
    ],
  },
  {
    identifier: 'youtube',
    name: 'YouTube',
    portal: 'Google Cloud',
    guide: 'https://developers.google.com/youtube/v3/getting-started',
    callbacks: ['youtube'],
    fields: [
      {
        label: 'Client ID',
        translationKey: 'client_id',
        env: 'YOUTUBE_CLIENT_ID',
      },
      {
        label: 'Client Secret',
        translationKey: 'client_secret',
        env: 'YOUTUBE_CLIENT_SECRET',
      },
    ],
  },
  {
    identifier: 'linkedin',
    name: 'LinkedIn',
    portal: 'LinkedIn Developers',
    guide:
      'https://learn.microsoft.com/en-us/linkedin/shared/authentication/getting-access',
    callbacks: ['linkedin', 'linkedin-page'],
    fields: [
      {
        label: 'Client ID',
        translationKey: 'client_id',
        env: 'LINKEDIN_CLIENT_ID',
      },
      {
        label: 'Client Secret',
        translationKey: 'client_secret',
        env: 'LINKEDIN_CLIENT_SECRET',
      },
    ],
  },
  {
    identifier: 'facebook',
    name: 'Facebook / Instagram Business',
    portal: 'Meta for Developers',
    guide:
      'https://developers.facebook.com/docs/development/create-an-app/',
    callbacks: ['facebook', 'instagram'],
    fields: [
      {
        label: 'Client ID',
        translationKey: 'client_id',
        env: 'FACEBOOK_APP_ID',
      },
      {
        label: 'Client Secret',
        translationKey: 'client_secret',
        env: 'FACEBOOK_APP_SECRET',
      },
    ],
  },
  {
    identifier: 'threads',
    name: 'Threads',
    portal: 'Meta for Developers',
    guide: 'https://developers.facebook.com/docs/threads/get-started',
    callbacks: ['threads'],
    httpsOnly: true,
    fields: [
      {
        label: 'Client ID',
        translationKey: 'client_id',
        env: 'THREADS_APP_ID',
      },
      {
        label: 'Client Secret',
        translationKey: 'client_secret',
        env: 'THREADS_APP_SECRET',
      },
    ],
  },
  {
    identifier: 'x',
    name: 'X',
    portal: 'X Developer Platform',
    guide: 'https://docs.x.com/overview',
    callbacks: ['x'],
    fields: [
      { label: 'API Key', translationKey: 'api_key', env: 'X_API_KEY' },
      {
        label: 'API Secret',
        translationKey: 'api_secret',
        env: 'X_API_SECRET',
      },
    ],
  },
  {
    identifier: 'pinterest',
    name: 'Pinterest',
    portal: 'Pinterest Developers',
    guide:
      'https://developers.pinterest.com/docs/getting-started/set-up-app/',
    callbacks: ['pinterest'],
    fields: [
      {
        label: 'Client ID',
        translationKey: 'client_id',
        env: 'PINTEREST_CLIENT_ID',
      },
      {
        label: 'Client Secret',
        translationKey: 'client_secret',
        env: 'PINTEREST_CLIENT_SECRET',
      },
    ],
  },
  {
    identifier: 'reddit',
    name: 'Reddit',
    portal: 'Reddit',
    guide: 'https://github.com/reddit-archive/reddit/wiki/OAuth2',
    callbacks: ['reddit'],
    fields: [
      {
        label: 'Client ID',
        translationKey: 'client_id',
        env: 'REDDIT_CLIENT_ID',
      },
      {
        label: 'Client Secret',
        translationKey: 'client_secret',
        env: 'REDDIT_CLIENT_SECRET',
      },
    ],
  },
  {
    identifier: 'gmb',
    name: 'Google My Business',
    portal: 'Google Cloud',
    guide: 'https://developers.google.com/my-business/content/basic-setup',
    callbacks: ['gmb'],
    fields: [
      {
        label: 'Client ID',
        translationKey: 'client_id',
        env: 'GOOGLE_GMB_CLIENT_ID',
      },
      {
        label: 'Client Secret',
        translationKey: 'client_secret',
        env: 'GOOGLE_GMB_CLIENT_SECRET',
      },
    ],
  },
  {
    identifier: 'tiktok-business',
    name: 'TikTok Business',
    portal: 'TikTok API for Business',
    guide: 'https://business-api.tiktok.com/portal/docs',
    // its portal only takes addresses that end with a slash
    callbacks: ['tiktok-business/'],
    httpsOnly: true,
    fields: [
      {
        label: 'Client ID',
        translationKey: 'client_id',
        env: 'TIKTOK_BUSINESS_CLIENT_ID',
      },
      {
        label: 'Client Secret',
        translationKey: 'client_secret',
        env: 'TIKTOK_BUSINESS_CLIENT_SECRET',
      },
    ],
  },
  {
    identifier: 'telegram',
    name: 'Telegram',
    portal: 'BotFather',
    guide: 'https://core.telegram.org/bots/tutorial',
    callbacks: [],
    fields: [
      {
        label: 'Bot Token',
        translationKey: 'bot_token',
        env: 'TELEGRAM_TOKEN',
      },
      {
        label: 'Bot Name',
        translationKey: 'bot_name',
        env: 'TELEGRAM_BOT_NAME',
      },
    ],
  },
  {
    identifier: 'discord',
    name: 'Discord',
    portal: 'Discord Developer Portal',
    guide:
      'https://docs.discord.com/developers/quick-start/getting-started',
    callbacks: ['discord'],
    fields: [
      {
        label: 'Client ID',
        translationKey: 'client_id',
        env: 'DISCORD_CLIENT_ID',
      },
      {
        label: 'Client Secret',
        translationKey: 'client_secret',
        env: 'DISCORD_CLIENT_SECRET',
      },
      {
        label: 'Bot Token',
        translationKey: 'bot_token',
        env: 'DISCORD_BOT_TOKEN_ID',
      },
    ],
  },
  {
    identifier: 'slack',
    name: 'Slack',
    portal: 'Slack API',
    guide: 'https://docs.slack.dev/quickstart',
    callbacks: ['slack'],
    httpsOnly: true,
    fields: [
      { label: 'Client ID', translationKey: 'client_id', env: 'SLACK_ID' },
      {
        label: 'Client Secret',
        translationKey: 'client_secret',
        env: 'SLACK_SECRET',
      },
    ],
  },
  {
    identifier: 'twitch',
    name: 'Twitch',
    portal: 'Twitch Developers',
    guide: 'https://dev.twitch.tv/docs/authentication/register-app/',
    callbacks: ['twitch'],
    fields: [
      {
        label: 'Client ID',
        translationKey: 'client_id',
        env: 'TWITCH_CLIENT_ID',
      },
      {
        label: 'Client Secret',
        translationKey: 'client_secret',
        env: 'TWITCH_CLIENT_SECRET',
      },
    ],
  },
  {
    identifier: 'kick',
    name: 'Kick',
    portal: 'Kick Dev',
    guide: 'https://docs.kick.com/getting-started/kick-apps-setup',
    callbacks: ['kick'],
    fields: [
      {
        label: 'Client ID',
        translationKey: 'client_id',
        env: 'KICK_CLIENT_ID',
      },
      {
        label: 'Client Secret',
        translationKey: 'client_secret',
        env: 'KICK_SECRET',
      },
    ],
  },
  {
    identifier: 'tumblr',
    name: 'Tumblr',
    portal: 'Tumblr',
    guide: 'https://www.tumblr.com/docs/en/api/v2',
    callbacks: ['tumblr'],
    fields: [
      {
        label: 'Client ID',
        translationKey: 'client_id',
        env: 'TUMBLR_CLIENT_ID',
      },
      {
        label: 'Client Secret',
        translationKey: 'client_secret',
        env: 'TUMBLR_CLIENT_SECRET',
      },
    ],
  },
  {
    identifier: 'mastodon',
    name: 'Mastodon',
    portal: 'Mastodon',
    guide: 'https://docs.joinmastodon.org/client/token/',
    callbacks: ['mastodon'],
    fields: [
      {
        label: 'Client ID',
        translationKey: 'client_id',
        env: 'MASTODON_CLIENT_ID',
      },
      {
        label: 'Client Secret',
        translationKey: 'client_secret',
        env: 'MASTODON_CLIENT_SECRET',
      },
    ],
  },
  {
    identifier: 'dribbble',
    name: 'Dribbble',
    portal: 'Dribbble',
    guide: 'https://developer.dribbble.com/v2/oauth/',
    callbacks: ['dribbble'],
    fields: [
      {
        label: 'Client ID',
        translationKey: 'client_id',
        env: 'DRIBBBLE_CLIENT_ID',
      },
      {
        label: 'Client Secret',
        translationKey: 'client_secret',
        env: 'DRIBBBLE_CLIENT_SECRET',
      },
    ],
  },
  {
    identifier: 'vk',
    name: 'VK',
    portal: 'VK ID',
    guide: 'https://id.vk.com/about/business/go/docs',
    callbacks: ['vk'],
    httpsOnly: true,
    fields: [
      { label: 'Client ID', translationKey: 'client_id', env: 'VK_ID' },
    ],
  },
  {
    identifier: 'whop',
    name: 'Whop',
    portal: 'Whop',
    guide: 'https://docs.whop.com',
    callbacks: ['whop'],
    fields: [
      {
        label: 'Client ID',
        translationKey: 'client_id',
        env: 'WHOP_CLIENT_ID',
      },
    ],
  },
  {
    identifier: 'mewe',
    name: 'MeWe',
    portal: 'MeWe',
    guide: 'https://mewe.com',
    callbacks: ['mewe'],
    fields: [
      { label: 'Client ID', translationKey: 'client_id', env: 'MEWE_APP_ID' },
      { label: 'API Key', translationKey: 'api_key', env: 'MEWE_API_KEY' },
    ],
  },
  {
    identifier: 'wrapcast',
    name: 'Farcaster',
    portal: 'Neynar',
    guide: 'https://docs.neynar.com',
    callbacks: [],
    fields: [
      {
        label: 'Client ID',
        translationKey: 'client_id',
        env: 'NEYNAR_CLIENT_ID',
      },
      { label: 'API Key', translationKey: 'api_key', env: 'NEYNAR_SECRET_KEY' },
      { label: 'App FID', translationKey: 'app_fid', env: 'NEYNAR_APP_FID' },
      {
        label: 'App Mnemonic',
        translationKey: 'app_mnemonic',
        env: 'NEYNAR_APP_MNEMONIC',
      },
    ],
  },
  {
    identifier: 'bluesky',
    name: 'Bluesky',
    callbacks: [],
    fields: [],
  },
  {
    identifier: 'wordpress',
    name: 'WordPress',
    callbacks: [],
    fields: [],
  },
  {
    identifier: 'medium',
    name: 'Medium',
    callbacks: [],
    fields: [],
  },
  {
    identifier: 'devto',
    name: 'Dev.to',
    callbacks: [],
    fields: [],
  },
  {
    identifier: 'hashnode',
    name: 'Hashnode',
    callbacks: [],
    fields: [],
  },
  {
    identifier: 'lemmy',
    name: 'Lemmy',
    callbacks: [],
    fields: [],
  },
  {
    identifier: 'nostr',
    name: 'Nostr',
    callbacks: [],
    fields: [],
  },
  {
    identifier: 'listmonk',
    name: 'ListMonk',
    callbacks: [],
    fields: [],
  },
  {
    identifier: 'moltbook',
    name: 'Moltbook',
    callbacks: [],
    fields: [],
  },
  {
    identifier: 'skool',
    name: 'Skool',
    callbacks: [],
    fields: [],
  },
];

// the first ones of the list, the rest are behind "Show more"
const MAIN_NETWORKS = 8;

const NetworkKeysSection = () => {
  const t = useT();
  const { frontEndUrl } = useVariables();
  const [active, setActive] = useState(networks[0]);
  const [showAll, setShowAll] = useState(false);

  // the selected one never disappears from the list
  const visibleNetworks = networks.filter(
    (network, index) => showAll || index < MAIN_NETWORKS || network === active
  );

  const callbackUrls = active.callbacks.map(
    (callback) =>
      `${
        active.httpsOnly && !frontEndUrl.startsWith('https')
          ? 'https://redirectmeto.com/'
          : ''
      }${frontEndUrl}/integrations/social/${callback}`
  );

  return (
    <div className="bg-newBgColorInnerInner rounded-[12px] border border-newBorder overflow-hidden">
      <div className="bg-newBgColorInner px-[20px] mobile:px-[14px] py-[14px] border-b border-newBorder flex items-start justify-between gap-[12px] mobile:flex-col">
        <div>
          <div className="text-[15px] font-[600]">
            {t('network_keys', 'Network keys')}
          </div>
          <div className="text-[13px] text-newTextColor/60 mt-[2px]">
            {t(
              'network_keys_description',
              'The keys of your own app in each network. They are set once, then the accounts are added from the calendar.'
            )}
          </div>
        </div>
        {!!active.guide && (
          <div className="flex flex-wrap gap-[6px] shrink-0 pt-[2px]">
            <a
              className="cursor-pointer px-[16px] h-[36px] bg-btnPrimary hover:opacity-80 text-btnPrimaryText transition-colors rounded-[8px] text-[13px] font-[600] flex items-center gap-[6px]"
              href={active.guide}
              target="_blank"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
              {t('read_the_docs', 'Docs')}
            </a>
          </div>
        )}
      </div>
      <div className="p-[20px] mobile:p-[14px] flex flex-col gap-[16px]">
        <div className="flex flex-col gap-[6px]">
          <div className="text-[13px] font-[600] text-newTextColor/60">
            {t('network', 'Network')}
          </div>
          <div className="flex flex-wrap gap-[6px]">
            {visibleNetworks.map((network) => (
              <button
                key={network.identifier}
                type="button"
                className={clsx(
                  'cursor-pointer px-[14px] h-[36px] text-[13px] font-[500] rounded-[8px] transition-colors flex items-center gap-[8px]',
                  active.identifier === network.identifier
                    ? 'bg-btnPrimary text-btnPrimaryText'
                    : 'bg-btnSimple text-newTextColor/60 hover:bg-boxHover hover:text-textColor'
                )}
                onClick={() => setActive(network)}
              >
                <PlatformIcon
                  identifier={network.identifier}
                  size={16}
                  iconClassName="rounded-[4px]"
                />
                {network.name}
              </button>
            ))}
            <button
              type="button"
              className="cursor-pointer px-[14px] h-[36px] text-[13px] font-[500] rounded-[8px] text-newTextColor/60 hover:text-textColor hover:underline"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll
                ? t('show_less', '- Show less')
                : `${t('show_more', '+ Show more')} (${
                    networks.length - visibleNetworks.length
                  })`}
            </button>
          </div>
        </div>
        <div className="text-[13px] text-newTextColor/60">
          {active.fields.length
            ? t(
                'network_keys_hint',
                'Create an app in {{portal}} and paste its keys here.',
                {
                  portal: active.portal,
                  interpolation: { escapeValue: false },
                }
              )
            : t(
                'network_keys_not_needed',
                '{{network}} needs no keys here: it asks for what it needs when you add the channel.',
                {
                  network: active.name,
                  interpolation: { escapeValue: false },
                }
              )}
        </div>
        {!!active.fields.length && (
          <>
            {/* nothing is saved yet: the fields are off so no key is typed for nothing */}
            <div className="grid grid-cols-2 mobile:grid-cols-1 gap-[16px] opacity-50">
              {active.fields.map((field) => (
                <Input
                  key={field.env}
                  label={field.label}
                  translationKey={field.translationKey}
                  name={field.env}
                  placeholder={field.env}
                  className="cursor-not-allowed"
                  disableForm={true}
                  removeError={true}
                  disabled={true}
                />
              ))}
            </div>
            {!!callbackUrls.length && (
              <div className="flex flex-col gap-[8px]">
                <div className="text-[13px] font-[600] text-newTextColor/60">
                  {t(
                    'network_return_address',
                    'Return address (paste it in the app of the network)'
                  )}
                </div>
                {callbackUrls.map((callbackUrl) => (
                  <div
                    key={callbackUrl}
                    className="flex items-center gap-[8px] mobile:flex-col mobile:items-start"
                  >
                    <pre className="bg-newBgColorInner border border-newBorder rounded-[8px] p-[16px] text-[13px] whitespace-pre-wrap break-all leading-[1.6] flex-1 mobile:w-full">
                      {callbackUrl}
                    </pre>
                    <CopyButton text={callbackUrl} label={t('copy', 'Copy')} />
                  </div>
                ))}
              </div>
            )}
            <div className="flex items-center gap-[12px]">
              <Button type="button" disabled={true}>
                {t('save', 'Save')}
              </Button>
              <div className="text-[13px] text-newTextColor/60">
                {t(
                  'network_keys_coming_soon',
                  'Coming soon: for now the keys go in the .env file.'
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export const ApiComponent = () => {
  const t = useT();

  return (
    <div className="flex flex-col gap-[20px]">
      <h3 className="text-[20px]">{t('api', 'API')}</h3>
      <NetworkKeysSection />
    </div>
  );
};
