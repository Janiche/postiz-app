import { Injectable } from '@nestjs/common';
import { readFile } from 'fs/promises';
import { ExternalPosts } from '@gitroom/nestjs-libraries/external-posts/external.posts.interface';

// Posts that live in another tool. They are only shown, never saved as posts of
// the app: those would be published a second time
@Injectable()
export class ExternalPostsService {
  async getPosts(): Promise<ExternalPosts> {
    if (!process.env.EXTERNAL_POSTS_FILE) {
      return { source: '', updatedAt: null, posts: [] };
    }

    try {
      return JSON.parse(await readFile(process.env.EXTERNAL_POSTS_FILE, 'utf8'));
    } catch (err) {
      // the calendar still works without them
      console.log('Could not read the external posts', err);
      return { source: '', updatedAt: null, posts: [] };
    }
  }
}
