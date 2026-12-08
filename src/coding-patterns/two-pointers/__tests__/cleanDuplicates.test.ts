import { cleanDuplicates, cleanDuplicatesWithSet } from '../cleanDuplicates';

describe.each([cleanDuplicates, cleanDuplicatesWithSet])('%p', (func) => {
  test('is a function', () => {
    expect(typeof func).toBe('function');
  });

  test.each([
    [[2, 3, 3, 3, 6, 9, 9], 4],
    [[2, 2, 2, 11], 2],
    [[1, 1, 2, 2, 3, 3, 4, 4], 4],
  ])(
    'array %s has %s unique values',
    (nums: number[], expectedUnique: number) => {
      expect(func(nums)).toEqual(expectedUnique);
    },
  );
});
