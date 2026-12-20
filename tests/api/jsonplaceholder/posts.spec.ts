import {
  test,
  expect,
} from '../../../src/fixtures/jsonplaceholder/api.fixture';
import { PostPayloads } from '../../../src/payloads/jsonplaceholder/posts';
import { PostsValidator } from '../../../src/validators/jsonplaceholder/posts.validator';
import { TEST_POSTS } from '../../../src/utils/test-data.constants';

test.describe('Posts API', () => {
  test('Get all posts', async ({ postsClient }) => {
    const response = await postsClient.getPosts();

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody).toBeInstanceOf(Array);
    expect(responseBody.length).toBeGreaterThan(0);

    for (const post of responseBody) {
      PostsValidator.validatePostStructure(post);
    }
  });

  test('Get post by id', async ({ postsClient }) => {
    const response = await postsClient.getPost(TEST_POSTS.POST_ID);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    PostsValidator.validatePostStructure(responseBody);
  });

  test('Should return 404 when requesting a post that does not exist', async ({
    postsClient,
  }) => {
    const response = await postsClient.getPost(TEST_POSTS.INVALID_POST_ID);

    expect(response.status()).toBe(404);
  });

  test('Create new post', async ({ postsClient }) => {
    const payload = PostPayloads.getRandomResource(TEST_POSTS.USER_ID);

    const response = await postsClient.createPost(payload);

    expect(response.status()).toBe(201);
    expect(response.statusText()).toBe(TEST_POSTS.CREATED);

    const responseBody = await response.json();

    PostsValidator.validatePostMatchesPayload(responseBody, payload);
  });

  test('CRUD operations on posts resource', async ({ postsClient }) => {
    // CREATE POST
    let payload = PostPayloads.getRandomResource(TEST_POSTS.USER_ID);

    payload.id = TEST_POSTS.POST_ID;

    const createResponse = await postsClient.createPost(payload);

    expect(createResponse.status()).toBe(201);

    const createdResource = await createResponse.json();

    PostsValidator.validatePostStructure(createdResource);

    // UPDATE POST
    payload = PostPayloads.getRandomResource(TEST_POSTS.USER_ID);
    payload.id = TEST_POSTS.POST_ID;

    const updateResponse = await postsClient.updatePost(payload);

    expect(updateResponse.status()).toBe(200);

    const updatedResource = await updateResponse.json();

    PostsValidator.validatePostMatchesPayload(updatedResource, payload);

    // DELETE POST
    const deleteResponse = await postsClient.deletePost(TEST_POSTS.POST_ID);

    expect(deleteResponse.status()).toBe(200);

    const deletedResource = await deleteResponse.json();

    expect(deletedResource).toEqual({});
  });
});
