export const TEST_USERS = {
  USER_ID: 1,
  INVALID_USER_ID: 0,
};

export const TEST_POSTS = {
  USER_ID: 2,
  INVALID_POST_ID: 0,
  CREATED: 'Created',
  POST_ID: 1,
  COMMENT_ID: 1,
} as const;

export const TEST_COMMENTS = {
  COMMENT_ID: 2,
  INVALID_COMMENT_ID: 0,
  POST_ID: 1,
} as const;