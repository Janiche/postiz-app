import { useCallback, useMemo } from 'react';
import useSWR from 'swr';
import { useFetch } from '@gitroom/helpers/utils/custom.fetch';
import type { ExternalPosts } from '@gitroom/nestjs-libraries/external-posts/external.posts.interface';

// The posts of another tool, in the shape the calendar draws. `external` is
// the name of the tool and marks them as read only
export const useExternalPosts = () => {
  const fetch = useFetch();
  const load = useCallback(async (): Promise<ExternalPosts> => {
    return (await fetch('/posts/external')).json();
  }, []);
  const { data } = useSWR('external-posts', load, {
    refreshInterval: 3600000,
    revalidateOnFocus: false,
    refreshWhenHidden: false,
    refreshWhenOffline: false,
  });

  return useMemo(
    () =>
      (data?.posts || []).map((post) => ({
        ...post,
        external: data!.source || 'External',
        tags: [] as any[],
      })),
    [data]
  );
};
