export type SumPair = [i: number, j: number];

export const NOT_FOUND: SumPair = [-1, -1];

export function targetSum(
  nums: number[],
  target: number,
): SumPair {
  let i = 0;
  let j = nums.length - 1;

  while (i < j) {
    const sum = nums[i] + nums[j];

    if (sum === target) {
      return [i, j];
    }

    if (sum > target) {
      j--;
    } else if (sum < target) {
      i++;
    }
  }

  return NOT_FOUND;
}

export function targetSumHash(nums: number[], target: number): SumPair {
  const map: Record<number, number> = {};

  // Look up for the pair by looking up for the i part (target - num) in the map
  // if found, it means i is in map and j is the current index (index of current value num)
  // else store num in map as { [num]: index }
  for (const [index, num] of nums.entries()) {
    if (target - num in map) {
      return [map[target - num], index];
    }
    map[num] = index;
  }

  return NOT_FOUND;
}
