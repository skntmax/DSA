// Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.

// Notice that the solution set must not contain duplicate triplets.

 

// Example 1:

// Input: nums = [-1,0,1,2,-1,-4]
// Output: [[-1,-1,2],[-1,0,1]]
// Explanation: 
// nums[0] + nums[1] + nums[2] = (-1) + 0 + 1 = 0.
// nums[1] + nums[2] + nums[4] = 0 + 1 + (-1) = 0.
// nums[0] + nums[3] + nums[4] = (-1) + 2 + (-1) = 0.
// The distinct triplets are [-1,0,1] and [-1,-1,2].
// Notice that the order of the output and the order of the triplets does not matter.
// Example 2:

// Input: nums = [0,1,1]
// Output: []
// Explanation: The only possible triplet does not sum up to 0.
// Example 3:

// Input: nums = [0,0,0]
// Output: [[0,0,0]]
// Explanation: The only possible triplet sums up to 0.



// solution : 


// For this problem, the optimized standard approach is Sorting + Two Pointers.

// The key is to reduce the 3-sum problem into a series of 2-sum problems.

// Logic

// First sort:

// [-1, 0, 1, 2, -1, -4]

// becomes:

// [-4, -1, -1, 0, 1, 2]

// Then:

// Fix one number nums[i].
// Use left = i + 1 and right = n - 1.
// Calculate:
// sum = nums[i] + nums[left] + nums[right]
// If:
// sum === 0 → found triplet
// sum < 0 → increase left
// sum > 0 → decrease right
// Skip duplicates.
// Optimized JavaScript
// var threeSum = function(nums) {
//     nums.sort((a, b) => a - b);

//     let result = [];

//     for (let i = 0; i < nums.length - 2; i++) {

//         // Skip duplicate first numbers
//         if (i > 0 && nums[i] === nums[i - 1]) {
//             continue;
//         }

//         let left = i + 1;
//         let right = nums.length - 1;

//         while (left < right) {

//             let sum = nums[i] + nums[left] + nums[right];

//             if (sum === 0) {
//                 result.push([nums[i], nums[left], nums[right]]);

//                 // Skip duplicates
//                 while (left < right && nums[left] === nums[left + 1]) {
//                     left++;
//                 }

//                 while (left < right && nums[right] === nums[right - 1]) {
//                     right--;
//                 }

//                 left++;
//                 right--;

//             } else if (sum < 0) {
//                 left++;

//             } else {
//                 right--;
//             }
//         }
//     }

//     return result;
// };
// Understand the important part

// For:

// [-4, -1, -1, 0, 1, 2]

// Suppose:

// i
// ↓
// -4  -1  -1  0  1  2
//     ↑               ↑
//   left            right

// Calculate:

// -4 + (-1) + 2 = -3

// Sum is negative, so we need a larger number.

// Therefore:

// left++

// Now:

// -4 + (-1) + 2 = -3
//              ↓
//         still negative

// Move left again.

// Eventually:

// -4 + 1 + 2 = -1

// Still negative.

// So -4 cannot produce a valid triplet here.

// Then move i to -1.

//      i
//      ↓
// [-4, -1, -1, 0, 1, 2]
//       ↑           ↑
//     left        right

// Now:

// -1 + (-1) + 2 = 0

// Found:

// [-1, -1, 2]

// Then:

// -1 + 0 + 1 = 0

// Found:

// [-1, 0, 1]
// Why duplicate handling is important

// Input:

// [-1, 0, 1, 2, -1, -4]

// contains two -1s.

// Without:

// if (i > 0 && nums[i] === nums[i - 1]) {
//     continue;
// }

// you could generate the same triplet multiple times.

// Similarly, after finding a result:

// while (left < right && nums[left] === nums[left + 1]) {
//     left++;
// }

// and:

// while (left < right && nums[right] === nums[right - 1]) {
//     right--;
// }

// prevent duplicate triplets.

// Complexity
// Sorting       → O(n log n)
// Two pointers  → O(n²)

// Total         → O(n²)
// Space         → O(1) auxiliary space*

// result itself takes O(k) space where k is the number of triplets returned.

// Interview shortcut to remember

// Think of 3Sum as:

// Sort
//   ↓
// Fix one number
//   ↓
// Two pointers for remaining two
//   ↓
// sum < 0 → left++
// sum > 0 → right--
// sum = 0 → save + skip duplicates

// This is the pattern you should remember for the interview


let target = 0 

var threeSum = function(nums) {
    
    let sortedArr = nums.sort((a,b)=> a-b )  // O n(logn)
    let res = [ ]
    for(let i=0 ;  i<sortedArr.length ; i++) { // O (n^2)
         let left = i+1
         let right = sortedArr.length -1 
      
         if (i > 0 && sortedArr[i] === sortedArr[i - 1]) {
            continue;
        }

         while(left<right ) {
               let totalSum = sortedArr[i]+ sortedArr[left]+sortedArr[right]
                //    console.log( i , "th sum element ", sortedArr[i], sortedArr[left],sortedArr[right]);

             if(totalSum<target) {
                 // need more bigger number
                 left++ 
             }

               if(totalSum>target) {
                 // need more lesser  number
                 right-- 
                
             }

              if(totalSum==target) {
                 res.push([sortedArr[i]  ,sortedArr[left],sortedArr[right] ]) 

                    // Skip duplicate left values
                    while (left < right && nums[left] === nums[left + 1]) {
                        left++;
                    }

                    // Skip duplicate right values
                    while (left < right && nums[right] === nums[right - 1]) {
                        right--;
                    }

                left++
                right--;
             }
             

         }
    }

    return res
};

console.log(threeSum([-1,0,1,2,-1,-4]));
console.log(threeSum([0,0,0,0]));
console.log(threeSum([1,2,0,1,0,0,0,0]));