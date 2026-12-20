import { expect } from '@playwright/test';
import { CommentPayload } from '../../../src/models/jsonplaceholder/comment.model';

export class CommentsValidator {
  static validateCommentStructure(comment: CommentPayload): void {
    expect(comment).toEqual(
      expect.objectContaining({
        id: expect.any(Number),
        postId: expect.any(Number),
        name: expect.any(String),
        email: expect.any(String),
        body: expect.any(String),
      }),
    );

    // Validate that string properties are not empty
    expect(comment.name.trim().length).toBeGreaterThan(0);
    expect(comment.email.trim().length).toBeGreaterThan(0);
    expect(comment.body.trim().length).toBeGreaterThan(0);
  }

  static validateCommentMatchesPayload(
    responseBody: CommentPayload,
    payload: Omit<CommentPayload, 'id'>,
  ): void {
    expect(responseBody.postId).toBe(payload.postId);
    expect(responseBody.name).toBe(payload.name);
    expect(responseBody.email).toBe(payload.email);
    expect(responseBody.body).toBe(payload.body);
  }
}
