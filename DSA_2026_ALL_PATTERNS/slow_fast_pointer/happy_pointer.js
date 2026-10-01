
// Write an algorithm to determine if a number n is happy.

// A happy number is a number defined by the following process:

// Starting with any positive integer, replace the number by the sum of the squares of its digits.
// Repeat the process until the number equals 1 (where it will stay), or it loops endlessly in a cycle which does not include 1.
// Those numbers for which this process ends in 1 are happy.
// Return true if n is a happy number, and false if not.

 

// Example 1:

// Input: n = 19
// Output: true
// Explanation:
// 12 + 92 = 82
// 82 + 22 = 68
// 62 + 82 = 100
// 12 + 02 + 02 = 1
// Example 2:

// Input: n = 2
// Output: false
 


// ============================================================================================================



// This is another Cycle Detection problem.

// The important pattern is:

// Happy Number → repeatedly transform the number → detect whether it reaches 1 or enters a cycle.

// You can solve it with either a Set or Fast & Slow Pointers.

// Easiest to understand: Set
// var isHappy = function(n) {
//     let seen = new Set();

//     while (n !== 1) {
//         if (seen.has(n)) {
//             return false;
//         }

//         seen.add(n);

//         let sum = 0;

//         while (n > 0) {
//             let digit = n % 10;
//             sum += digit * digit;
//             n = Math.floor(n / 10);
//         }

//         n = sum;
//     }

//     return true;
// };
// Let's trace 19
// 19
//  ↓
// 1² + 9² = 82
//  ↓
// 8² + 2² = 68
//  ↓
// 6² + 8² = 100
//  ↓
// 1² + 0² + 0² = 1

// We reach:

// n === 1

// Therefore:

// return true;
// What happens with 2?
// 2
// ↓
// 4
// ↓
// 16
// ↓
// 37
// ↓
// 58
// ↓
// 89
// ↓
// 145
// ↓
// 42
// ↓
// 20
// ↓
// 4  ← already seen

// We have:

// 4 → 16 → 37 → ... → 20 → 4

// That's a cycle.

// Therefore:

// return false;
// The pattern is exactly like your previous linked-list cycle question

// Previously:

// Linked List
//     ↓
// next → next → next
//     ↓
// detect repeated node

// Here:

// Number
//   ↓
// sum of digit squares
//   ↓
// new number
//   ↓
// new number
//   ↓
// ...
//   ↓
// detect repeated number

// So you can recognize:

// Repeated transformation
//         +
// Possibility of infinite loop
//         ↓
// Cycle Detection
// Very important

// You can also use Floyd's Fast & Slow Pointer, which gives:

// Time:  O(log n) approximately
// Space: O(1)

// But for learning the pattern, I recommend understanding the Set version first. It is the same idea as your previous detectCycle solution:

// if (seen.has(n)) {
//     return false;
// }

// seen.add(n);

// The only difference is that instead of moving:

// head = head.next;

// we calculate:

// n = sumOfSquares(n);


var isHappy = function(n) {
    let seen = new Set()

    while(n!==1) {
        //  if found loop 
          if(seen.has(n)) {
            // console.log("found a cycle of ", n );
            return false 
          }

          seen.add(n)

          let total = 0
          while(n>0) {
             let  lastDigit  = n%10
             total+=lastDigit*lastDigit
            //  console.log("lastDigit",lastDigit);
             n = Math.floor(n/10)
          }
          
        // console.log(total);
        n= total   
     }

     return true 
}

console.log(isHappy(19));