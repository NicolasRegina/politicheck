export const MAX_PROMISE_ID_LENGTH = 100;
export const VALID_PROMISE_VOTE_TYPES = ['fulfilled', 'inProgress', 'broken'] as const;

export type PromiseVoteType = (typeof VALID_PROMISE_VOTE_TYPES)[number];

export function isValidPromiseVotePayload(
  promiseId: unknown,
  voteType: unknown
): promiseId is string {
  return (
    typeof promiseId === 'string' &&
    promiseId.length > 0 &&
    promiseId.length <= MAX_PROMISE_ID_LENGTH &&
    /^[a-zA-Z0-9_-]+$/.test(promiseId) &&
    typeof voteType === 'string' &&
    (VALID_PROMISE_VOTE_TYPES as readonly string[]).includes(voteType)
  );
}
