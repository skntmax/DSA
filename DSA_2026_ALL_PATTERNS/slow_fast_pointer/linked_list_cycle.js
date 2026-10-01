// https://leetcode.com/problems/linked-list-cycle/description/
// Given head, the head of a linked list, determine if the linked list has a cycle in it.

// There is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the next pointer. Internally, pos is used to denote the index of the node that tail's next pointer is connected to. Note that pos is not passed as a parameter.

// Return true if there is a cycle in the linked list. Otherwise, return false.

 

// Example 1:


// Input: head = [3,2,0,-4], pos = 1
// Output: true
// Explanation: There is a cycle in the linked list, where the tail connects to the 1st node (0-indexed).
// Example 2:


// Input: head = [1,2], pos = 0
// Output: true
// Explanation: There is a cycle in the linked list, where the tail connects to the 0th node.
// Example 3:


// Input: head = [1], pos = -1
// Output: false
// Explanation: There is no cycle in the linked list.

//     solution
//   ========================================================================================================================================

// Pattern: Fast & Slow Pointers — Floyd's Cycle Detection

// Whenever you see:

// "Does a linked list contain a cycle?"

// Think:

// Fast + Slow pointers
//         ↓
// Floyd's Cycle Detection
// 1. The basic idea

// Use two pointers:

// slow
// fast

// Start both at head.

// slow → moves 1 step
// fast → moves 2 steps

// Example:

// 3 → 2 → 0 → -4
//     ↑         ↓
//     └─────────┘

// There is a cycle.

// Movement:

// slow: 3 → 2 → 0 → -4 → 2 → 0 → ...

// fast: 3 → 0 → 2 → -4 → 0 → 2 → ...

// Eventually they must meet.

// So:

// slow === fast

// means:

// Cycle exists
// 2. Why does meeting mean a cycle?

// Imagine people running around a circular track.

// One person runs:

// 1 step

// The other runs:

// 2 steps

// The faster person will eventually catch the slower person.

// Same thing happens inside a linked-list cycle.

// But if there is no cycle:

// 1 → 2 → 3 → 4 → null

// fast eventually reaches:

// null

// Therefore:

// fast === null

// or:

// fast.next === null

// means there is no cycle.

// 3. Code
// var hasCycle = function(head) {
//     let slow = head;
//     let fast = head;

//     while (fast && fast.next) {
//         slow = slow.next;
//         fast = fast.next.next;

//         if (slow === fast) {
//             return true;
//         }
//     }

//     return false;
// };
// 4. Understand the while

// This:

// while (fast && fast.next)

// is important.

// Why?

// Because we're doing:

// fast = fast.next.next;

// We need to make sure:

// fast
// fast.next

// both exist.

// Otherwise we could try accessing .next on null.

// 5. Trace Example 1
// 3 → 2 → 0 → -4
//     ↑         ↓
//     └─────────┘

// Initially:

// slow = 3
// fast = 3
// Round 1
// slow = slow.next;
// fast = fast.next.next;

// So:

// slow = 2
// fast = 0

// Not equal.

// Round 2
// slow = 0
// fast = 2

// Not equal.

// Round 3
// slow = -4
// fast = -4

// They meet.

// Therefore:

// return true;
// 6. No-cycle example
// 1 → 2 → 3 → null

// Initially:

// slow = 1
// fast = 1

// After one iteration:

// slow = 2
// fast = 3

// Next iteration:

// slow = 3
// fast = null

// Now:

// while (fast && fast.next)

// becomes false.

// Therefore:

// return false;
// 7. Why not use a Set?

// You could do:

// let visited = new Set();

// while (head) {
//     if (visited.has(head)) {
//         return true;
//     }

//     visited.add(head);
//     head = head.next;
// }

// return false;

// This works.

// But:

// Time:  O(n)
// Space: O(n)

// because we store every node.

// Floyd's algorithm:

// Time:  O(n)
// Space: O(1)

// That's why the Fast & Slow Pointer approach is preferred when the problem asks for constant extra space.

// The pattern you should memorize

// For linked lists:

// Cycle detection
// "Is there a cycle?"
//         ↓
// Fast & Slow
//         ↓
// slow = +1 step
// fast = +2 steps
//         ↓
// slow === fast
//         ↓
// cycle
// Template
// let slow = head;
// let fast = head;

// while (fast && fast.next) {

//     slow = slow.next;
//     fast = fast.next.next;

//     if (slow === fast) {
//         return true;
//     }
// }

// return false;

// The key mental trigger is:

// Linked List + Cycle → Floyd's Fast & Slow Pointer.


var hasCycle = function(head) {
    let seen = new Set()
    
    while(head){
        if(seen.has(head)) {
            return true 
        }else{
            seen.add(head)
            head = head.next
        }
    }
    return false 
};

var hasCycle2 = function(head) {
   
   let slow =  head 
   let fast = head

    while(fast && fast.next) {
        slow = slow.next  
        fast = fast.next.next

        if(slow==fast) return true 
    }

    return false 
   
};