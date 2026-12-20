import { test as base } from '@playwright/test';
import { PostsClient } from '../../clients/jsonplaceholder/posts.client';
import { UsersClient } from '../../clients/jsonplaceholder/users.client';

type ApiFixtures = {
  usersClient: UsersClient;
  postsClient: PostsClient;
};

export const test = base.extend<ApiFixtures>({
  usersClient: async ({ request }, use) => {
    await use(new UsersClient(request));
  },
  postsClient: async ({ request }, use) => {
    await use(new PostsClient(request));
  },
});

export { expect } from '@playwright/test';
