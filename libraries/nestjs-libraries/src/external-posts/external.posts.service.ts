import { Injectable } from '@nestjs/common';
import { readFile } from 'fs/promises';
import { ExternalPosts } from '@gitroom/nestjs-libraries/external-posts/external.posts.interface';

// Posts that live in other tools (one JSON file each, EXTERNAL_POSTS_FILE
// lists them separated by commas). They are only shown, never saved as posts
// of the app: those would be published a second time
@Injectable()
export class ExternalPostsService {
  async getPosts(): Promise<ExternalPosts[]> {
    // a file listed twice would draw its posts twice
    const files = [
      ...new Set(
        (process.env.EXTERNAL_POSTS_FILE || '')
          .split(',')
          .map((file) => file.trim())
          .filter(Boolean)
      ),
    ];

    const sources = await Promise.all(files.map((file) => this.read(file)));
    return sources.filter((source): source is ExternalPosts => !!source);
  }

  private async read(file: string): Promise<ExternalPosts | null> {
    try {
      const source = JSON.parse(await readFile(file, 'utf8'));
      return Array.isArray(source?.posts) ? source : null;
    } catch (err) {
      // the calendar still works without them, and with the other files
      console.log('Could not read the external posts', file, err);
      return null;
    }
  }
}
