import { FC, useMemo } from 'react';
import clsx from 'clsx';
import { groupBy } from 'lodash';
import { useT } from '@gitroom/react/translation/get.transation.service.client';
import { usePostScores } from '@gitroom/frontend/components/launches/helpers/use.post.scores';

// The scores other tools gave a post, one tile each: the value against its
// maximum, red when it is under the minimum the tool asked for
export const PostScores: FC<{ postId?: string }> = ({ postId }) => {
  const t = useT();
  const { data } = usePostScores(postId);
  const sources = useMemo(
    () => Object.entries(groupBy(Array.isArray(data) ? data : [], 'source')),
    [data]
  );

  if (!sources.length) {
    return null;
  }

  return (
    <div className="flex flex-col gap-[12px]">
      {sources.map(([source, scores]) => (
        <div key={source} className="flex flex-col gap-[8px]">
          <div className="text-[12px] font-[500] uppercase tracking-[0.04em] text-textItemBlur">
            {t('scores_from', 'Scores from {{source}}', { source })}
          </div>
          <div className="grid grid-cols-2 gap-[1px] rounded-[12px] overflow-hidden border border-newTableBorder bg-newTableBorder">
            {scores.map((score) => {
              const failing = score.min !== null && score.value < score.min;
              return (
                <div
                  key={score.label}
                  className="flex flex-col gap-[6px] p-[12px] min-w-0 bg-newTableHeader"
                >
                  <div className="text-[12px] font-[500] text-textItemBlur truncate">
                    {score.label}
                  </div>
                  <div className="flex items-baseline gap-[4px] tabular-nums">
                    <span
                      className={clsx(
                        'text-[22px] leading-[28px] font-[600]',
                        failing ? 'text-[#f97066]' : 'text-[#32d583]'
                      )}
                    >
                      {score.value}
                    </span>
                    <span className="text-[12px] text-textItemBlur">
                      / {score.max}
                    </span>
                  </div>
                  <div className="h-[4px] rounded-full bg-newTableBorder overflow-hidden">
                    <div
                      className={clsx(
                        'h-full rounded-full',
                        failing ? 'bg-[#f97066]' : 'bg-[#32d583]'
                      )}
                      style={{
                        width: `${Math.min(
                          100,
                          Math.max(0, (score.value / score.max) * 100)
                        )}%`,
                      }}
                    />
                  </div>
                  {score.min !== null && (
                    <div className="text-[12px] text-textItemBlur">
                      {t('score_minimum', 'Minimum {{value}}', {
                        value: score.min,
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};
