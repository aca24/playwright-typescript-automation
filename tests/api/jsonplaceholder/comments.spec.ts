import {
  test,
  expect,
} from '../../../src/fixtures/jsonplaceholder/api.fixture';
import { CommentPayloads } from '../../../src/payloads/jsonplaceholder/comments';
import { CommentsValidator } from '../../../src/validators/jsonplaceholder/comments.validator';
import { TEST_COMMENTS } from '../../../src/utils/test-data.constants';

test.describe('Comments API', () => {
  test('Get all comments', async ({ commentsClient }) => {
    const response = await commentsClient.getComments();

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody).toBeInstanceOf(Array);
    expect(responseBody.length).toBeGreaterThan(0);

    for (const comment of responseBody) {
      CommentsValidator.validateCommentStructure(comment);
    }
  });

  test('Get comment by id', async ({ commentsClient }) => {
    const response = await commentsClient.getComment(TEST_COMMENTS.COMMENT_ID);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    CommentsValidator.validateCommentStructure(responseBody);
  });

  test('Should return 404 when requesting a comment that does not exist', async ({
    commentsClient,
  }) => {
    const response = await commentsClient.getComment(
      TEST_COMMENTS.INVALID_COMMENT_ID,
    );

    expect(response.status()).toBe(404);
  });

  test('Create new comment', async ({ commentsClient }) => {
    const payload = CommentPayloads.getRandomResource(TEST_COMMENTS.POST_ID);

    const response = await commentsClient.createComment(payload);

    expect(response.status()).toBe(201);

    const responseBody = await response.json();

    CommentsValidator.validateCommentStructure(responseBody);

    expect(responseBody.id).toBeGreaterThan(0);

    CommentsValidator.validateCommentMatchesPayload(responseBody, payload);
  });

  test('CRUD operations on comments resource', async ({ commentsClient }) => {
    // CREATE COMMENT
    let payload = CommentPayloads.getRandomResource(TEST_COMMENTS.POST_ID);

    const createResponse = await commentsClient.createComment(payload);

    expect(createResponse.status()).toBe(201);

    const createdResource = await createResponse.json();

    CommentsValidator.validateCommentStructure(createdResource);

    expect(createdResource.id).toBeGreaterThan(0);

    // UPDATE COMMENT
    payload = CommentPayloads.getRandomResource(TEST_COMMENTS.POST_ID);

    payload.id = TEST_COMMENTS.COMMENT_ID;

    const updateResponse = await commentsClient.updateComment(payload);

    expect(updateResponse.status()).toBe(200);
    const updatedResource = await updateResponse.json();

    CommentsValidator.validateCommentMatchesPayload(updatedResource, payload);

    // DELETE COMMENT
    const deleteResponse = await commentsClient.deleteComment(
      TEST_COMMENTS.COMMENT_ID,
    );

    expect(deleteResponse.status()).toBe(200);

    const deletedResource = await deleteResponse.json();

    expect(deletedResource).toEqual({});
  });
});
