import { useCallback } from 'react';
import useSWR from 'swr';
import { useFetch } from '@gitroom/helpers/utils/custom.fetch';

export interface PostScore {
  source: string;
  label: string;
  value: number;
  max: number;
  min: number | null;
}

// The scores other tools gave a post, none for a post not saved yet
export const usePostScores = (postId?: string) => {
  const fetch = useFetch();
  const load = useCallback(async (): Promise<PostScore[]> => {
    return (await fetch(`/posts/${postId}/scores`)).json();
  }, [postId]);

  return useSWR(postId ? `/posts/${postId}/scores` : null, load, {
    revalidateOnFocus: false,
  });
};
