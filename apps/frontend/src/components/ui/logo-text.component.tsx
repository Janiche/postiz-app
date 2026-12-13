import React from 'react';
import SafeImage from '@gitroom/react/helpers/safe.image';

export const LogoTextComponent = () => {
  return (
    <div className="flex items-center gap-[10px]">
      <SafeImage
        src="/nowhen-archive-logo.png"
        alt=""
        width={36}
        height={36}
      />
      <div className="text-[18px] leading-[1] font-[700] whitespace-nowrap">
        NOWHEN ARCHIVE
      </div>
    </div>
  );
};
