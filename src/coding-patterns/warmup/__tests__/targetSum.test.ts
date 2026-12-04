import { describe, expect, test } from '@jest/globals';
import { targetSum } from '../targetSum';

describe('targetSum', () => {
  test('is a function', () => {
    expect(typeof targetSum).toBe('function');
  });

  test.each([
    [[1, 2, 3, 4, 6], [1, 3], 6],
    [[2, 5, 9, 11], [0, 2], 11],
    [[1, 3, 5, 7, 9], [3, 4], 16],
    [[], [-1, -1], 2],
  ])('in array %s, the indexes %s adds up to %s', (nums, expectedIndexes, target) => {
    expect(targetSum(nums, target)).toEqual(expectedIndexes);
  });
});
