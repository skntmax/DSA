// Given the head of a sorted linked list, delete all duplicates such that each element appears only once. Return the linked list sorted as well.

// // Soretd Linked List 
// Example 1:

//  ['1',ADD] --> ['1',ADD] -->['2',ADD]
  
//  Answer : 
//  ['1',ADD] -->['2',ADD]

// Input: head = [1,1,2]
// Output: [1,2]
// Example 2:

//  ['1',ADD] --> ['1',ADD] -->['2',ADD] --> ['2',ADD] --> ['3',ADD]


// Input: head = [1,1,2,3,3]
// Output: [1,2,3]




// Yes — this is a Linked List + duplicate removal problem.

// The important thing is that the linked list is already sorted.

// For:

// 1 → 1 → 2 → 3 → 3

// Because it is sorted, duplicates will always be next to each other.

// Core logic

// Use one pointer:

// current = head;

// Compare:

// current.val
//       ↓
// 1 → 1 → 2 → 3 → 3

// If:

// current.val == current.next.val

// then we don't move current. Instead, we skip the duplicate node:

// current.next = current.next.next;

// Otherwise, move forward:

// current = current.next;
// Step-by-step

// Starting:

// 1 → 1 → 2 → 3 → 3
// ↑
// current

// 1 == 1

// So:

// current.next = current.next.next;

// Now:

// 1 → 2 → 3 → 3
// ↑
// current

// Next:

// 1 != 2

// Move:

// 1 → 2 → 3 → 3
//     ↑
//   current

// 2 != 3, move again:

// 1 → 2 → 3 → 3
//         ↑
//       current

// Now:

// 3 == 3

// Skip duplicate:

// 1 → 2 → 3
//         ↑
//       current

// Done.

// Java solution
// public ListNode deleteDuplicates(ListNode head) {

//     ListNode current = head;

//     while (current != null && current.next != null) {

//         if (current.val == current.next.val) {
//             current.next = current.next.next;
//         } else {
//             current = current.next;
//         }
//     }

//     return head;
// }
// The most important line
// current.next = current.next.next;

// Suppose:

// current
//    ↓
//    1 → 1 → 2

// Initially:

// current.next → second 1

// After:

// current.next = current.next.next;

// it becomes:

// current
//    ↓
//    1 ─────→ 2

// We have effectively removed the second 1 from the linked list.

// Why don't we do current = current.next after finding a duplicate?

// This is an important interview point.

// If we have:

// 1 → 1 → 1 → 2
// ↑
// current

// After removing one:

// 1 → 1 → 2
// ↑
// current

// There could still be another duplicate immediately after current.

// So we check again:

// 1 → 1 → 2
// ↑
// current

// and remove it:

// 1 → 2
// ↑
// current

// Only when the values are different do we move current.

// Complexity
// Time  : O(n)
// Space : O(1)

// No new linked list is required. We are simply changing the next pointers of the existing nodes.

// Pattern to remember:

// Sorted Linked List + Remove Duplicates → compare current with current.next, and skip duplicates using current.next = current.next.next.




var deleteDuplicates = function(head) {
   // if current's next elemtn is same as the current one ,then remove the next simmple 
 
 let tmp = head 
 while(tmp &&  tmp.next) {
  if(tmp.val==tmp.next.val) {
    // remove the next one 
    tmp.next = tmp.next.next
  }else{
   tmp = tmp.next   
   }
      
 }
  return  head 
};