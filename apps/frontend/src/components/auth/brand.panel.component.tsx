import clsx from 'clsx';
import { jetbrainsMono } from '@gitroom/frontend/fonts/jetbrains-mono/jetbrains.mono.font';

export const BrandPanelComponent = () => {
  return (
    <div className="flex-1 min-w-0 hidden lg:flex flex-col justify-center gap-[56px] p-[64px] border-s border-newBgLineColor">
      {/* sized in em, so the wordmark scales as one piece with the panel */}
      <div
        dir="ltr"
        className="text-[length:min((100vw_-_688px)/4.2,190px)]"
      >
        <div className="leading-[0.85] font-[700] tracking-[0.01em] -ml-[0.05em]">
          NOWHEN
        </div>
        <div className="flex items-center gap-[0.13em] mt-[0.18em]">
          <div className="w-[0.67em] h-[0.055em] bg-newAccent" />
          <div
            className={clsx(
              jetbrainsMono.className,
              'text-[0.19em] leading-[1.3] font-[500] tracking-[0.5em]'
            )}
          >
            ARCHIVE
          </div>
        </div>
      </div>
      <div
        dir="ltr"
        className={clsx(
          jetbrainsMono.className,
          'text-[16px] tracking-[0.04em] text-newTableText'
        )}
      >
        Stories from no when.
      </div>
    </div>
  );
};
