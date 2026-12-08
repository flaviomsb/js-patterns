/**
 * This challenge is about removing duplicate values from
 * a sorted array of numbers and return the length of clean array
 **/

// This is the usual way to tackle this in JS
export function cleanDuplicatesWithSet(nums: number[]) {
  return new Set(nums).size;
}

export function cleanDuplicates(nums: number[]): number {
  // Initialize a variable 'nextNonDuplicate' to keep track of the index of the next non-duplicate element.
  let nextNonDuplicate = 1;

  // Initialize a variable 'i' to iterate through the array.
  let i = 0;

  // Start a while loop to iterate through the elements of the array 'nums'.
  while (i < nums.length) {
    // Check if the element at 'nextNonDuplicate - 1' index is not equal to the current element at 'i' index.
    if (nums[nextNonDuplicate - 1] !== nums[i]) {
      // If they are not equal, it means a new non-duplicate element is found.
      // Set the element at 'nextNonDuplicate' index to the current element at 'i' index.
      nums[nextNonDuplicate] = nums[i];

      // Increment 'nextNonDuplicate' to prepare for the next non-duplicate element.
      nextNonDuplicate += 1;
    }

    // Increment the iterator 'i' to move to the next element in the array.
    i += 1;
  }

  // After processing the array, 'nextNonDuplicate' represents the length of the modified array with no duplicates.
  // Return 'nextNonDuplicate' as the result.
  return nextNonDuplicate;
}
