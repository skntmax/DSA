// https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/description/

// optimised solution : 

// The key logic is to use the fact that the array is already sorted.

// Two-pointer approach

// Take two pointers:

// left  = 0
// right = numbers.length - 1

// For:

// [2, 7, 11, 15]
// target = 9

// We check the sum of the two pointer values.

// Step 1
// left = 0  → 2
// right = 3 → 15

// 2 + 15 = 17

// 17 > 9, so the sum is too large.

// Because the array is sorted, we need a smaller number, so move right left:

// right--
// Step 2
// 2 + 11 = 13

// Still too large:

// right--
// Step 3
// 2 + 7 = 9

// Target found.

// Indices are 1-indexed, so:

// left + 1  = 1
// right + 1 = 2

// Answer:

// [1, 2]
// The complete logic
// if numbers[left] + numbers[right] == target
//     → return [left + 1, right + 1]

// if sum > target
//     → right--

// if sum < target
//     → left++

// Why does this work?

// Because the array is sorted:

// 2  7  11  15
// ↑           ↑
// L           R
// If sum > target, moving left right would make the sum even bigger, so we must decrease right.
// If sum < target, moving right left would make the sum even smaller, so we must increase left.
// Java
// public int[] twoSum(int[] numbers, int target) {

//     int left = 0;
//     int right = numbers.length - 1;

//     while (left < right) {

//         int sum = numbers[left] + numbers[right];

//         if (sum == target) {
//             return new int[]{left + 1, right + 1};
//         }

//         if (sum > target) {
//             right--;
//         } else {
//             left++;
//         }
//     }

//     return new int[]{-1, -1};
// }

// Complexity:

// Time: O(n) — each pointer moves at most n times.
// Space: O(1) — only left, right, and sum are used.

// The important interview concept here is: sorted array + find pair = think Two Pointers.


var twoSum = function(numbers, target) {
let left = 0
let right =  numbers.length - 1

 for(let i=0 ;  i<numbers.length; i++) {
    let total = numbers[right]+numbers[left]
    if(total==target) {
        return [left+1 , right+1]
    }

    if(total>target) {
        right--
    }else{
        left++
    }
 }
    
};