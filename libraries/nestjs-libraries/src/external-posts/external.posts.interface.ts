import type { State } from '@prisma/client';

export interface ExternalPost {
  id: string;
  publishDate: string;
  content: string;
  state: State;
  error: string | null;
  thumbnail: string | null;
  integration: {
    id: string;
    name: string;
    picture: string | null;
    providerIdentifier: string;
  };
}

export interface ExternalPosts {
  // the name of the tool they come from
  source: string;
  // when they were read from it
  updatedAt: string | null;
  posts: ExternalPost[];
}
