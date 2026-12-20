import { expect } from '@playwright/test';
import { PostPayload } from '../../../src/models/jsonplaceholder/post.model';

export class PostsValidator {
  static validatePostStructure(post: PostPayload): void {
    expect(post).toEqual(
      expect.objectContaining({
        id: expect.any(Number),
        userId: expect.any(Number),
        title: expect.any(String),
        body: expect.any(String),
      }),
    );

    // Validate that string properties are not empty
    expect(post.title.trim().length).toBeGreaterThan(0);
    expect(post.body.trim().length).toBeGreaterThan(0);
  }

  static validatePostMatchesPayload(
    responseBody: PostPayload,
    payload: Omit<PostPayload, 'id'>,
  ): void {
    expect(responseBody.userId).toBe(payload.userId);
    expect(responseBody.title).toBe(payload.title);
    expect(responseBody.body).toBe(payload.body);
  }
}
