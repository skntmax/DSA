// Given an integer array nums sorted in non-decreasing order, return an array of the squares of each number sorted in non-decreasing order.

 

// Example 1:

// Input: nums = [-4,-1,0,3,10]
// Output: [0,1,9,16,100]
// Explanation: After squaring, the array becomes [16,1,0,9,100].
// After sorting, it becomes [0,1,9,16,100].
// Example 2:

// Input: nums = [-7,-3,2,3,11]
// Output: [4,9,9,49,121]


// Logic

// Because nums is already sorted:

// Negative numbers have larger squares toward the left.
// Positive numbers have larger squares toward the right.
// So compare the absolute values at both ends.
// Put the larger square at the end of the result array.
// O(n) solution
// var sortedSquares = function(nums) {
//     let left = 0;
//     let right = nums.length - 1;

//     let result = new Array(nums.length);
//     let index = nums.length - 1;

//     while (left <= right) {
//         let leftSquare = nums[left] * nums[left];
//         let rightSquare = nums[right] * nums[right];

//         if (leftSquare > rightSquare) {
//             result[index] = leftSquare;
//             left++;
//         } else {
//             result[index] = rightSquare;
//             right--;
//         }

//         index--;
//     }

//     return result;
// };
// Example
// nums = [-7, -3, 2, 3, 11]

//  L                    R
// -7  -3   2   3   11
// ↑                   ↑

// 49                  121

// 121 is larger → put it at the end.

// [_, _, _, _, 121]

// Move right:

// -7  -3   2   3
// ↑              ↑

// 49              9

// 49 is larger:

// [_, _, _, 49, 121]

// Continue until:

// [4, 9, 9, 49, 121]
// Complexity
// Approach	Time	Space
// Square + sort()	O(n log n)	O(n)
// Two pointers	O(n)	O(n)

// Key interview idea: Since the input is sorted, don't actually sort the squared values. Use the fact that the largest square must come from one of the two ends.


var sortedSquares1 = function(nums) {
       let left = 0 
       let right = nums.length -1 
        let res = []
        let index = nums.length - 1;
    
        for(let i=0 ; i<nums.length ; i++) {
         let leftSq =  nums[left]*nums[left]
         let rightSq =nums[right]*nums[right] 
          if(rightSq>leftSq) {
            res[index] = rightSq;
            right--
          }else{
            res[index] = leftSq;
            left++
          }
          index--;

       }
       return res     
};



var sortedSquares2 = function(nums) {
    let left = 0;   
    let right = nums.length - 1;
    let index = right;
    let res = new Array(nums.length);

    while (left <= right) {
        if (Math.abs(nums[left]) > Math.abs(nums[right])) {
            res[index--] = nums[left] * nums[left];
            left++;
        } else {
            res[index--] = nums[right] * nums[right];
            right--;
        }
    }

    return res;
};

console.log(sortedSquares1([-4,-1,0,3,10])); // 6 ms 
console.log(sortedSquares2([-4,-1,0,3,10])); // 2 ms 



