export function targetSum(
  nums: number[],
  target: number,
): [i: number, j: number] {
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

  return [-1, -1];
}
