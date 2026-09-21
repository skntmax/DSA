// Given an integer array nums of length n where all the integers of nums are in the range [1, n] and each integer appears at most twice, return an array of all the integers that appears twice.

// You must write an algorithm that runs in O(n) time and uses only constant auxiliary space, excluding the space needed to store the output

 

// Example 1:

// Input: nums = [4,3,2,7,8,2,3,1]
// Output: [2,3]
// Example 2:

// Input: nums = [1,1,2]
// Output: [1]
// Example 3:

// Input: nums = [1]
// Output: []



// ================================================================================================================



// solution :

// Use the array itself to remember which numbers you've already seen.

// 1. Look at the constraint

// You are told:

// nums.length = n
// nums[i] is between 1 and n

// For example:

// nums = [4,3,2,7,8,2,3,1]

// There are 8 elements, so:

// n = 8

// Every number is between:

// 1 and 8

// That is very important.

// Because for every number, we can convert it to an index:

// number 1 → index 0
// number 2 → index 1
// number 3 → index 2
// number 4 → index 3
// ...
// number 8 → index 7

// Basically:

// index = number - 1;
// 2. What are we trying to know?

// We want to know:

// "Have I already seen this number?"

// Normally, you might use:

// let seen = new Set();

// For example:

// if (seen.has(2)) {
//     // duplicate
// }

// seen.add(2);

// But Set uses extra memory.

// The question says:

// O(1) auxiliary space

// So we can't use a Set.

// Instead, we're going to use the existing nums array itself.

// 3. How can the array remember something?

// We use the negative sign.

// For example:

// positive = haven't seen
// negative = already seen

// Imagine:

// 7

// means:

// "I haven't marked this yet."

// And:

// -7

// means:

// "I've already marked this."

// We don't care about changing the sign because we'll use Math.abs() whenever we need the actual number.

// 4. Let's walk through the actual example
// nums = [4,3,2,7,8,2,3,1]

// Start:

// index
//  0  1  2  3  4  5  6  7

// [4, 3, 2, 7, 8, 2, 3, 1]
// First number = 4

// We want to mark that 4 has appeared.

// Where do we mark 4?

// Remember:

// number → index

// 4 → 4 - 1
//   → 3

// So look at:

// nums[3]

// Currently:

// nums[3] = 7

// It's positive, so this is the first time we've seen 4.

// Make it negative:

// [4, 3, 2, -7, 8, 2, 3, 1]
//           ↑
//         index 3

// Now the array remembers:

// 4 has been seen.

// 5. Next number = 3

// Number:

// 3

// Its corresponding index:

// 3 - 1 = 2

// Look at:

// nums[2]

// Currently:

// 2

// Positive → first time seeing 3.

// Make it negative:

// [4, 3, -2, -7, 8, 2, 3, 1]

// Now:

// 3 has been seen
// 6. Next number = 2

// Number:

// 2

// Corresponding index:

// 2 - 1 = 1

// Look at:

// nums[1]

// It's:

// 3

// Positive.

// So this is the first time we've seen 2.

// Make it negative:

// [4, -3, -2, -7, 8, 2, 3, 1]

// Now:

// 2 has been seen
// 7. Next number = 7

// Number:

// 7

// Index:

// 7 - 1 = 6

// nums[6] is:

// 3

// Positive.

// Mark it:

// [4, -3, -2, -7, 8, 2, -3, 1]

// Now:

// 7 has been seen
// 8. Next number = 8

// Number:

// 8

// Index:

// 8 - 1 = 7

// nums[7]:

// 1

// Positive.

// Mark:

// [4, -3, -2, -7, 8, 2, -3, -1]

// Now:

// 8 has been seen
// 9. Now comes the important part

// Next number:

// 2

// But remember, we already saw 2.

// Calculate:

// 2 - 1 = 1

// Look at:

// nums[1]

// What is there?

// -3

// It's already negative!

// That means:

// 2 was already seen.

// Therefore:

// res.push(2);
// 10. Then 3

// Next number:

// 3

// Index:

// 3 - 1 = 2

// Look at:

// nums[2]

// It's:

// -2

// Already negative.

// Therefore:

// 3 is duplicate

// Add:

// res.push(3);

// Final:

// [2, 3]
// Now look at the entire trick

// We are basically using this mapping:

// Number        Index to mark

//   1    ───→     0
//   2    ───→     1
//   3    ───→     2
//   4    ───→     3
//   5    ───→     4
//   6    ───→     5
//   7    ───→     6
//   8    ───→     7

// And:

// positive → first occurrence
// negative → already occurred



var findDuplicates = function(nums) {
  let res = []
    for(let i =0 ; i<nums.length ; i++ ) {

        const value = Math.abs(nums[i]);
        const newIndex = value - 1;
        if(nums[newIndex] <0) {
            // number already been seen or marked
              res.push(value);
        }else if(nums[newIndex]){
             nums[newIndex] = -nums[newIndex];
        }     
    }
    
    return res 

};