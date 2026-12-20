import {
  test,
  expect,
} from '../../../src/fixtures/jsonplaceholder/api.fixture';
import { UserPayloads } from '../../../src/payloads/jsonplaceholder/users';
import { UserPayload } from '../../../src/models/jsonplaceholder/user.model';
import { UsersValidator } from '../../../src/validators/jsonplaceholder/users.validator';
import { TEST_USERS } from '../../../src/utils/test-data.constants';

test.describe('Comments API', () => {
  test('Get all comments', async ({ usersClient }) => {
    const response = await usersClient.getUsers();

    expect(response.status()).toBe(200);

    const responseBody: UserPayload[] = await response.json();

    expect(responseBody).toBeInstanceOf(Array);
    expect(responseBody.length).toBeGreaterThan(0);

    // Validate every user
    for (const user of responseBody) {
      UsersValidator.validateUserStructure(user);
    }

    // Validate unique user IDs
    const userIds = responseBody.map((user) => user.id);

    expect(new Set(userIds).size).toBe(userIds.length);
  });

  test('Should return 404 when requesting a user that does not exist', async ({
    usersClient,
  }) => {
    const response = await usersClient.getUser(TEST_USERS.INVALID_USER_ID);

    expect(response.status()).toBe(404);
  });

  test('Get user by id', async ({ usersClient }) => {
    const response = await usersClient.getUser(TEST_USERS.USER_ID);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    UsersValidator.validateUserStructure(responseBody);
  });

  test('Create new user', async ({ usersClient }) => {
    const payload = UserPayloads.getRandomUser();

    const response = await usersClient.createUser(payload);

    expect(response.status()).toBe(201);

    const responseBody = await response.json();

    UsersValidator.validateUserStructure(responseBody);

    expect(responseBody.id).toBeGreaterThan(0);

    UsersValidator.validateUserMatchesPayload(responseBody, payload);
  });

  test('CRUD operations on users resource', async ({ usersClient }) => {
    // CREATE USER
    let payload = UserPayloads.getRandomUser();

    const createResponse = await usersClient.createUser(payload);

    expect(createResponse.status()).toBe(201);

    const createdResource = await createResponse.json();

    UsersValidator.validateUserStructure(createdResource);

    expect(createdResource.id).toBeGreaterThan(0);

    // UPDATE USER
    payload = UserPayloads.getRandomUser();

    payload.id = TEST_USERS.USER_ID;

    const updateResponse = await usersClient.updateUser(payload);

    expect(updateResponse.status()).toBe(200);
    const updatedResource = await updateResponse.json();

    UsersValidator.validateUserMatchesPayload(updatedResource, payload);

    // DELETE USER
    const deleteResponse = await usersClient.deleteUser(TEST_USERS.USER_ID);

    expect(deleteResponse.status()).toBe(200);

    const deletedResource = await deleteResponse.json();

    expect(deletedResource).toEqual({});
  });
});
