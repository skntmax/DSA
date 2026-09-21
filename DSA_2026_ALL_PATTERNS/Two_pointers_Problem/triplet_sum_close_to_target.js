// You are given an integer array nums of length n and an integer target.

// Find three integers at distinct indices in nums such that the sum is closest to target.

// Return the sum of the three integers.

// You may assume that each input would have exactly one solution.

 

// Example 1:

// Input: nums = [-1,2,1,-4], target = 1
// Output: 2
// Explanation: The sum that is closest to the target is 2. (-1 + 2 + 1 = 2).
// Example 2:

// Input: nums = [0,0,0], target = 1
// Output: 0
// Explanation: The sum that is closest to the target is 0. (0 + 0 + 0 = 0).
 
[-4,-1,1,2]
var threeSumClosest = function(nums, target) {
    nums = nums.sort((a,b)=> a-b)
    let max
    for(let i=0 ; i<nums.length-1 ; i++) {
        
        let left =  i+1 
        let right = nums.length-1
        max = nums[i] 
        while(left<right) {
            let sum  = nums[i] + nums[left]+nums[right]
            console.log( i , "overall sum ", nums[i] , nums[left],nums[right], "total", nums[i] +nums[left]+nums[right]);
            if(sum<target) {
                left++
            }
            
             if(sum>target) {
                right--
            }
            
            if(sum==target) {
                console.log( i , "overall sum ", nums[i] , nums[left],nums[right]);
                if(sum>max){ 
                    max= sum 
                }
            
                left++
                right--
            }
    
        }

    }
    

    return max 

};


console.log(threeSumClosest([-1,2,1,-4],1));