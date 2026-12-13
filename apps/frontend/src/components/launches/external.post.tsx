'use client';

import { FC, memo, useCallback } from 'react';
import clsx from 'clsx';
import { useT } from '@gitroom/react/translation/get.transation.service.client';
import { useModals } from '@gitroom/frontend/components/layout/new-modal';
import { fromUtc } from '@gitroom/frontend/components/layout/set.timezone';
import { PlatformIcon } from '@gitroom/frontend/components/ui/platform.icon.component';
import { isUSCitizen } from './helpers/isuscitizen.utils';

const useStateLabel = () => {
  const t = useT();
  return (state: string) =>
    state === 'PUBLISHED'
      ? t('published', 'Published')
      : state === 'ERROR'
      ? t('error', 'Error')
      : state === 'DRAFT'
      ? t('draft', 'Draft')
      : t('scheduled', 'Scheduled');
};

const ExternalPostModal: FC<{ post: any }> = ({ post }) => {
  const t = useT();
  const stateLabel = useStateLabel();
  return (
    <div className="flex flex-col gap-[16px] text-textColor text-[14px]">
      <div className="flex gap-[16px] mobile:flex-col">
        {!!post.thumbnail && (
          <img
            src={post.thumbnail}
            alt=""
            className="w-[160px] rounded-[8px] object-cover self-start"
          />
        )}
        <div className="flex flex-col gap-[10px] flex-1">
          <div className="text-newTextColor/60">
            {post.integration.name} ({post.integration.providerIdentifier}) ·{' '}
            {fromUtc(post.publishDate).format(
              isUSCitizen() ? 'MM/DD/YYYY hh:mm A' : 'DD/MM/YYYY HH:mm'
            )}{' '}
            · {stateLabel(post.state)}
          </div>
          {!!post.error && <div className="text-red-500">{post.error}</div>}
          <div className="whitespace-pre-wrap break-words">{post.content}</div>
        </div>
      </div>
      <div className="text-newTextColor/60 text-[12px]">
        {t(
          'external_post_read_only',
          'This post lives in {{source}}. Here you can only see it, change it there.',
          { source: post.external, interpolation: { escapeValue: false } }
        )}
      </div>
    </div>
  );
};

// A post of another tool: it can be opened, but not dragged, edited or deleted
export const ExternalPostItem: FC<{
  post: any;
  display: 'day' | 'week' | 'month';
  showTime?: boolean;
}> = memo(({ post, display, showTime }) => {
  const t = useT();
  const modal = useModals();
  const stateLabel = useStateLabel();

  const open = useCallback(() => {
    modal.openModal({
      title: post.external,
      closeOnClickOutside: true,
      closeOnEscape: true,
      withCloseButton: true,
      classNames: {
        modal: 'w-[100%] max-w-[700px]',
      },
      children: <ExternalPostModal post={post} />,
    });
  }, [modal, post]);

  return (
    <div
      onClick={open}
      className={clsx(
        'w-full flex h-full flex-1 flex-col relative cursor-pointer',
        post.state === 'ERROR' && 'rounded-[10px] ring-2 ring-red-500',
        post.state === 'PUBLISHED' && 'rounded-[10px] ring-2 ring-green-500'
      )}
    >
      <div
        className={clsx(
          'text-white text-[11px] h-[24px] min-h-[24px] w-full rounded-t-[10px] flex items-center justify-center px-[5px] bg-menuDots',
          display === 'month' && 'mobile:hidden'
        )}
      >
        {post.external} · {stateLabel(post.state)}
      </div>
      <div
        className={clsx(
          'gap-[5px] w-full flex h-full flex-1 rounded-b-[10px] p-[8px] text-[14px] bg-newColColor',
          display === 'month' &&
            'mobile:p-[4px] mobile:rounded-[10px] mobile:justify-center'
        )}
      >
        {/* the icon sits under the avatar, a brand mark can't cover it */}
        <div className="relative min-w-[20px] flex flex-col items-start gap-[3px] shrink-0">
          <img
            className="w-[20px] h-[20px] rounded-[8px]"
            src={post.integration.picture || '/no-picture.jpg'}
            alt=""
          />
          <PlatformIcon
            identifier={post.integration.providerIdentifier}
            size={12}
            className="relative z-[16]"
            iconClassName="w-[12px] h-[12px] rounded-[8px] border border-fifth"
            markClassName={clsx(
              'bg-newColColor',
              display === 'month' && 'mobile:hidden'
            )}
          />
        </div>
        <div
          className={clsx(
            'flex-1 min-w-0 min-h-[40px] text-start break-words line-clamp-2',
            display === 'month' && 'mobile:hidden'
          )}
        >
          {post.content || t('no_content', 'no content')}
        </div>
        {showTime && (
          <div className="text-textColor/50 text-[12px] whitespace-nowrap flex items-center">
            {fromUtc(post.publishDate).format(
              isUSCitizen() ? 'hh:mm A' : 'HH:mm'
            )}
          </div>
        )}
      </div>
    </div>
  );
});
