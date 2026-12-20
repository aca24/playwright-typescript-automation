import { test as base } from '@playwright/test';
import { UsersClient } from '../../clients/jsonplaceholder/users.client';
import { PostsClient } from '../../clients/jsonplaceholder/posts.client';
import { CommentsClient } from '../../clients/jsonplaceholder/comments.client';

type ApiFixtures = {
  usersClient: UsersClient;
  postsClient: PostsClient;
  commentsClient: CommentsClient;
};

export const test = base.extend<ApiFixtures>({
  usersClient: async ({ request }, use) => {
    await use(new UsersClient(request));
  },
  postsClient: async ({ request }, use) => {
    await use(new PostsClient(request));
  },
  commentsClient: async ({ request }, use) => {
    await use(new CommentsClient(request));
  },
});

export { expect } from '@playwright/test';
