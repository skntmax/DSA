// https://leetcode.com/problems/find-the-duplicate-number/?


var findDuplicate = function(nums) {
    if(Array.isArray(nums) && nums.length==0) return  null
    
    // sol 1 
    // for(let i =0 ; i<nums.length ; i++) {

    //    let eleIndex =  nums.length- Math.abs(nums[i]) // max it can go up to 

    //    if(nums[eleIndex]<0) {
    //         return Math.abs (nums[eleIndex])
    //     }else{
    //         nums[eleIndex] = -1*nums[eleIndex]
    //     }
    //     console.log(nums);
    // }


    // sol 2
    
    // let seen = new Set()
    
    // for(let i=0 ; i<nums.length ; i++) {
    //     if(seen.has(nums[i])) {
    //         return nums[i]
    //     }else{
    //         seen.add(nums[i])
    //     }
    // }
    
    // return null


    // sol 3  Optimized solution — O(n) time, O(1) space
    
    //  let slow = nums[0];
    // let fast = nums[0];

    // // Find intersection point
    // do {
    //     slow = nums[slow];
    //     fast = nums[nums[fast]];
    // } while (slow !== fast);

    // // Find cycle entrance = duplicate number
    // slow = nums[0];

    // while (slow !== fast) {
    //     slow = nums[slow];
    //     fast = nums[fast];
    // }

    // return slow;
};

console.log(findDuplicate([1,3,4,2,2]));

// 1--> 4-1 = 3 ==> nums[3] = [1,3,4,-2,2]

// 3--> 4-3 = 1 ==> nums[1] = [1,-3,4,-2,2]

// 4--> 4-4 = 0 ==> nums[0] = [-1,-3,4,-2,2]

// 2--> 4-2 = 2 ==> nums[2] = [-1,-3,-4,-2,2]

// 2--> 4-2 = 2 ==> nums[2] = [-1,-3,-4,-2,2]


// sol 3 : optimised solution : 


// Why does this work?

// Take:

// nums = [1,3,4,2,2]

// Treat each value as the next index:

// index:  0  1  2  3  4
// value:  1  3  4  2  2

// So:

// 0 → 1 → 3 → 2 → 4
//         ↑       ↓
//         └───────┘

// The duplicate 2 causes the cycle.

// That's exactly what Floyd's algorithm detects.

// Phase 1 — Find a meeting point
// slow = nums[slow];
// fast = nums[nums[fast]];

// slow moves 1 step, fast moves 2 steps.

// Eventually:

// slow === fast

// This tells us a cycle exists, but the meeting point isn't necessarily the duplicate.

// Phase 2 — Find cycle entrance

// Reset:

// slow = nums[0];

// Then move both one step:

// slow = nums[slow];
// fast = nums[fast];

// When they meet again:

// slow === fast

// that value is the duplicate number.

// Complexity
// Time:  O(n)
// Space: O(1)

// And importantly:

// ✅ Doesn't modify nums
// ✅ No Set
// ✅ No extra array
// ✅ Constant extra space

// Pattern to remember:

// Array values in [1, n] + exactly one duplicate + cannot modify array + O(1) space → Floyd's Cycle Detection.