import { test as base } from '@playwright/test';
import { UsersClient } from '../../clients/jsonplaceholder/users.client';

type ApiFixtures = {
  usersClient: UsersClient;
};

export const test = base.extend<ApiFixtures>({
  usersClient: async ({ request }, use) => {
    await use(new UsersClient(request));
  },
});

export { expect } from "@playwright/test";