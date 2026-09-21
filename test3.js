        //  0 1 2 3 4 5 6 7.  --> indexes 
let  nums = [4,3,2,7,8,2,3,1]


var findDuplicates = function(nums) {
    let res = []
    for(let i =0 ; i<nums.length ; i++ ) {
        let eleIndex = Math.abs(nums[i])-1 // index
        if(nums[eleIndex] <0) {
            // number already been seen or marked
              res.push(Math.abs(nums[i]));
        }else if(nums[eleIndex]){
             nums[eleIndex] = -nums[eleIndex];
        }     
    }
    
    return res 

};

console.log(findDuplicates(nums));  