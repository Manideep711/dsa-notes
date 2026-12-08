import React from "react";
import { tokens } from "../../../../tokens";
import { PatternProblems } from "../../../../PatternProblems";

const GROUPS = [
  {
    pattern: "Fast & Slow Pointers (Hare & Tortoise)",
    summary: "Move one pointer at 1x speed and another at 2x speed (or with a fixed N-step gap) to find midpoints, cycles, or kth-from-end in a single pass.",
    problems: [
      {
        id: "linked_list-p1",
        title: "Q. Find Middle of Linked List (Hare Tortoise Algorithm)",
        url: "https://leetcode.com/problems/middle-of-the-linked-list/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "When the fast pointer (2 steps) reaches the end, where is the slow pointer (1 step)?",
        approach: "Initialize both slow and fast at head. Advance slow by 1 and fast by 2 while fast != null && fast.next != null. When the loop ends, slow points to the middle node (second middle for even length).",
        code: `class Solution {
    public ListNode middleNode(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        return slow;
    }
}`,
      },
      {
        id: "linked_list-p2",
        title: "Q. Delete Middle of Linked list",
        url: "https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "To delete the middle node, you need a pointer to the node right before it.",
        approach: "Handle single-node lists by returning null. Start fast at head.next.next and slow at head so that when fast reaches the end, slow stops just before the middle node. Bypass the middle with slow.next = slow.next.next.",
        code: `class Solution {
    public ListNode deleteMiddle(ListNode head) {
        if (head == null || head.next == null) return null;
        ListNode slow = head, fast = head.next.next;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        slow.next = slow.next.next;
        return head;
    }
}`,
      },
      {
        id: "linked_list-p3",
        title: "Q. Detect Cycle in a linked list",
        url: "https://leetcode.com/problems/linked-list-cycle/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "If two runners run on a circular track at different speeds, they are guaranteed to meet.",
        approach: "Initialize slow and fast at head. Move slow by 1 and fast by 2. If fast or fast.next becomes null, there is no cycle; if slow == fast, a cycle exists.",
        code: `public class Solution {
    public boolean hasCycle(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;
        }
        return false;
    }
}`,
      },
      {
        id: "linked_list-p4",
        title: "Q. Remove Nth node from the end of linked list",
        url: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Maintain a fixed gap of N nodes between two pointers using a dummy head.",
        approach: "Attach a dummy node before head and place both slow and fast at dummy. Advance fast by N+1 steps, then move both until fast reaches null. Slow now sits right before the target node; unlink it with slow.next = slow.next.next.",
        code: `class Solution {
    public ListNode removeNthFromEnd(ListNode head, int n) {
        ListNode dummy = new ListNode(0, head);
        ListNode slow = dummy, fast = dummy;
        for (int i = 0; i <= n; i++) {
            fast = fast.next;
        }
        while (fast != null) {
            slow = slow.next;
            fast = fast.next;
        }
        slow.next = slow.next.next;
        return dummy.next;
    }
}`,
      },
      {
        id: "linked_list-p5",
        title: "Q. Split a circular linked list into two circular lists",
        url: "https://www.geeksforgeeks.org/problems/split-a-circular-linked-list-into-two-halves/1?utm_source=gfg&utm_medium=article&utm_campaign=bottom_sticky_on_article",
        complexity: "O(N) Time / O(1) Space",
        hint: "Use slow and fast pointers stopping when fast.next == head or fast.next.next == head.",
        approach: "Advance slow by 1 and fast by 2 until fast.next == head (odd length) or fast.next.next == head (even length). If even, move fast one step further so it points to the tail. Split at slow.next, making both halves point back to their respective heads.",
        code: `class Solution {
    public Pair<Node, Node> splitList(Node head) {
        if (head == null) return new Pair<>(null, null);
        Node slow = head, fast = head;
        while (fast.next != head && fast.next.next != head) {
            slow = slow.next;
            fast = fast.next.next;
        }
        if (fast.next.next == head) fast = fast.next;
        Node head1 = head;
        Node head2 = slow.next;
        fast.next = head2;
        slow.next = head1;
        return new Pair<>(head1, head2);
    }
}`,
      },
    ],
  },
  {
    pattern: "In-Place Reversal & Grouping",
    summary: "Reverse links in O(1) extra space using prev/curr/next pointers to flip whole lists, halves, or fixed-size groups.",
    problems: [
      {
        id: "linked_list-p6",
        title: "Q. Reverse the linked list (Iterative + Recursive)",
        url: "https://leetcode.com/problems/reverse-linked-list/description/",
        complexity: "O(N) Time / O(1) Space (Iterative)",
        hint: "Save curr.next before redirecting curr.next = prev.",
        approach: "Maintain prev = null and curr = head. On each step, store next = curr.next, point curr.next = prev, and advance prev = curr, curr = next. Return prev as the new head.",
        code: `class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode prev = null, curr = head;
        while (curr != null) {
            ListNode next = curr.next;
            curr.next = prev;
            prev = curr;
            curr = next;
        }
        return prev;
    }

    public ListNode reverseListRecursive(ListNode head) {
        if (head == null || head.next == null) return head;
        ListNode newHead = reverseListRecursive(head.next);
        head.next.next = head;
        head.next = null;
        return newHead;
    }
}`,
      },
      {
        id: "linked_list-p7",
        title: "Q. Palindrome linked list",
        url: "https://leetcode.com/problems/palindrome-linked-list/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Find the middle, reverse the second half in-place, and compare both halves.",
        approach: "Use fast & slow pointers to locate the middle node, then reverse the list starting from slow. Compare values from head and the reversed second half node by node until the second half ends.",
        code: `class Solution {
    public boolean isPalindrome(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        ListNode second = reverse(slow);
        ListNode first = head;
        while (second != null) {
            if (first.val != second.val) return false;
            first = first.next;
            second = second.next;
        }
        return true;
    }

    private ListNode reverse(ListNode head) {
        ListNode prev = null, curr = head;
        while (curr != null) {
            ListNode next = curr.next;
            curr.next = prev;
            prev = curr;
            curr = next;
        }
        return prev;
    }
}`,
      },
      {
        id: "linked_list-p8",
        title: "Q. Reverse Nodes in K Group",
        url: "https://leetcode.com/problems/reverse-nodes-in-k-group/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Check if at least K nodes remain before reversing the current group, then stitch groupPrev to the new group head.",
        approach: "Use a dummy node and track groupPrev before each K-node block. Probe K steps ahead; if fewer than K nodes remain, stop. Reverse the K nodes in-place, connect groupPrev.next to the kth node, and advance groupPrev to the old group start (now the tail).",
        code: `class Solution {
    public ListNode reverseKGroup(ListNode head, int k) {
        ListNode dummy = new ListNode(0, head);
        ListNode groupPrev = dummy;
        while (true) {
            ListNode kth = groupPrev;
            for (int i = 0; i < k && kth != null; i++) kth = kth.next;
            if (kth == null) break;

            ListNode groupNext = kth.next;
            ListNode prev = groupNext, curr = groupPrev.next;
            while (curr != groupNext) {
                ListNode tmp = curr.next;
                curr.next = prev;
                prev = curr;
                curr = tmp;
            }
            ListNode tail = groupPrev.next;
            groupPrev.next = kth;
            groupPrev = tail;
        }
        return dummy.next;
    }
}`,
      },
      {
        id: "linked_list-p9",
        title: "Q. Pairwise swap nodes of Linked List",
        url: "https://www.geeksforgeeks.org/problems/pairwise-swap-elements-of-a-linked-list-by-swapping-data/1",
        complexity: "O(N) Time / O(1) Space",
        hint: "Use a dummy node and rewire adjacent pairs (first, second) while keeping prev anchored.",
        approach: "Attach a dummy node before head with prev = dummy. While prev.next != null && prev.next.next != null, let first = prev.next and second = first.next. Rewire first.next = second.next, second.next = first, prev.next = second, then advance prev = first.",
        code: `class Solution {
    public Node pairwiseSwap(Node head) {
        Node dummy = new Node(0);
        dummy.next = head;
        Node prev = dummy;
        while (prev.next != null && prev.next.next != null) {
            Node first = prev.next;
            Node second = first.next;
            first.next = second.next;
            second.next = first;
            prev.next = second;
            prev = first;
        }
        return dummy.next;
    }
}`,
      },
    ],
  },
  {
    pattern: "Two-Pointer & Pointer Rewiring",
    summary: "Partition nodes into separate chains or synchronize two pointers across lists without allocating extra node arrays.",
    problems: [
      {
        id: "linked_list-p10",
        title: "Q. Segregate a linked list into odd and even list",
        url: "https://leetcode.com/problems/odd-even-linked-list/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Maintain separate odd and even heads, link odd->odd.next.next and even->even.next.next, then join them.",
        approach: "Keep odd = head, even = head.next, and evenHead = even. While even != null && even.next != null, link odd.next = even.next, advance odd, link even.next = odd.next, and advance even. Finally attach odd.next = evenHead.",
        code: `class Solution {
    public ListNode oddEvenList(ListNode head) {
        if (head == null) return null;
        ListNode odd = head, even = head.next, evenHead = even;
        while (even != null && even.next != null) {
            odd.next = even.next;
            odd = odd.next;
            even.next = odd.next;
            even = even.next;
        }
        odd.next = evenHead;
        return head;
    }
}`,
      },
      {
        id: "linked_list-p11",
        title: "Q. Sort a linked list of 0's, 1's and 2's",
        url: "https://www.geeksforgeeks.org/problems/given-a-linked-list-of-0s-1s-and-2s-sort-it/1",
        complexity: "O(N) Time / O(1) Space",
        hint: "Create three dummy lists (for 0s, 1s, and 2s) and stitch their tails to heads.",
        approach: "Initialize zeroD, oneD, twoD dummy nodes and tail pointers. Traverse the list, appending each node to its matching bucket. Connect zeroTail.next to oneD.next (or twoD.next if 1s are empty), oneTail.next to twoD.next, and terminate twoTail.next = null.",
        code: `class Solution {
    static Node segregate(Node head) {
        Node zeroD = new Node(0), oneD = new Node(0), twoD = new Node(0);
        Node zero = zeroD, one = oneD, two = twoD;
        Node curr = head;
        while (curr != null) {
            if (curr.data == 0) {
                zero.next = curr;
                zero = zero.next;
            } else if (curr.data == 1) {
                one.next = curr;
                one = one.next;
            } else {
                two.next = curr;
                two = two.next;
            }
            curr = curr.next;
        }
        zero.next = (oneD.next != null) ? oneD.next : twoD.next;
        one.next = twoD.next;
        two.next = null;
        return zeroD.next;
    }
}`,
      },
      {
        id: "linked_list-p12",
        title: "Q. Intersection point of two linked list",
        url: "https://leetcode.com/problems/intersection-of-two-linked-lists/description/",
        complexity: "O(N + M) Time / O(1) Space",
        hint: "If pointer A switches to headB when it hits null and pointer B switches to headA, both travel the exact same total distance.",
        approach: "Initialize a = headA and b = headB. In each step, move a = (a == null) ? headB : a.next and b = (b == null) ? headA : b.next. They either meet at the intersection node or both become null together.",
        code: `public class Solution {
    public ListNode getIntersectionNode(ListNode headA, ListNode headB) {
        ListNode a = headA, b = headB;
        while (a != b) {
            a = (a == null) ? headB : a.next;
            b = (b == null) ? headA : b.next;
        }
        return a;
    }
}`,
      },
    ],
  },
  {
    pattern: "Dummy Head, Sorted Merge & List Sorting",
    summary: "Use a dummy sentinel to build new sorted/summed lists cleanly, and apply divide-and-conquer merge sort for O(N log N) sorting.",
    problems: [
      {
        id: "linked_list-p13",
        title: "Q. Add two numbers using Linked List",
        url: "https://leetcode.com/problems/add-two-numbers/description/",
        complexity: "O(max(N, M)) Time / O(max(N, M)) Space",
        hint: "Simulate elementary addition digit by digit while tracking carry.",
        approach: "Use a dummy head and carry = 0. While l1 != null || l2 != null || carry != 0, sum available node values plus carry, append a new node with sum % 10, and update carry = sum / 10.",
        code: `class Solution {
    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {
        ListNode dummy = new ListNode(0);
        ListNode curr = dummy;
        int carry = 0;
        while (l1 != null || l2 != null || carry != 0) {
            int sum = carry;
            if (l1 != null) { sum += l1.val; l1 = l1.next; }
            if (l2 != null) { sum += l2.val; l2 = l2.next; }
            curr.next = new ListNode(sum % 10);
            curr = curr.next;
            carry = sum / 10;
        }
        return dummy.next;
    }
}`,
      },
      {
        id: "linked_list-p14",
        title: "Q. Intersection of two Sorted linked list",
        url: "https://www.geeksforgeeks.org/problems/intersection-of-two-sorted-linked-lists/1?utm_source=gfg&utm_medium=article&utm_campaign=bottom_sticky_on_article",
        complexity: "O(N + M) Time / O(min(N, M)) Space",
        hint: "Advance the pointer with the smaller value; when both match, append to result and advance both.",
        approach: "Walk both sorted lists with pointers p1 and p2. If p1.data == p2.data, append a new node to a dummy list and advance both; otherwise advance whichever pointer has the smaller data value.",
        code: `class Solution {
    public static Node findIntersection(Node head1, Node head2) {
        Node dummy = new Node(0), tail = dummy;
        Node p1 = head1, p2 = head2;
        while (p1 != null && p2 != null) {
            if (p1.data == p2.data) {
                tail.next = new Node(p1.data);
                tail = tail.next;
                p1 = p1.next;
                p2 = p2.next;
            } else if (p1.data < p2.data) {
                p1 = p1.next;
            } else {
                p2 = p2.next;
            }
        }
        return dummy.next;
    }
}`,
      },
      {
        id: "linked_list-p15",
        title: "Q. Insert in a sorted list",
        url: "https://www.geeksforgeeks.org/problems/insert-in-a-sorted-list/1",
        complexity: "O(N) Time / O(1) Space",
        hint: "Handle insertion at the head (key <= head.data) or use a dummy node to treat all positions uniformly.",
        approach: "Create a dummy node pointing to head. Advance curr while curr.next != null && curr.next.data < key. Insert the new node between curr and curr.next, then return dummy.next.",
        code: `class Solution {
    Node sortedInsert(Node head, int key) {
        Node dummy = new Node(0);
        dummy.next = head;
        Node curr = dummy;
        while (curr.next != null && curr.next.data < key) {
            curr = curr.next;
        }
        Node node = new Node(key);
        node.next = curr.next;
        curr.next = node;
        return dummy.next;
    }
}`,
      },
      {
        id: "linked_list-p16",
        title: "Q. Insertion Sort on Linked List",
        url: "https://leetcode.com/problems/insertion-sort-list/description/",
        complexity: "O(N^2) Time / O(1) Space",
        hint: "Maintain a sorted dummy list and insert each node from the unsorted part into its sorted position.",
        approach: "Create a dummy node representing the sorted prefix. For each curr node in the input, save next = curr.next, scan from dummy until prev.next == null || prev.next.val >= curr.val, insert curr after prev, and advance curr = next.",
        code: `class Solution {
    public ListNode insertionSortList(ListNode head) {
        ListNode dummy = new ListNode(0);
        ListNode curr = head;
        while (curr != null) {
            ListNode next = curr.next;
            ListNode prev = dummy;
            while (prev.next != null && prev.next.val < curr.val) {
                prev = prev.next;
            }
            curr.next = prev.next;
            prev.next = curr;
            curr = next;
        }
        return dummy.next;
    }
}`,
      },
      {
        id: "linked_list-p17",
        title: "Q. Merge Sort on Linked List",
        url: "https://leetcode.com/problems/sort-list/description/",
        complexity: "O(N log N) Time / O(log N) Space",
        hint: "Split the list at the middle using slow/fast pointers, recursively sort both halves, and merge them.",
        approach: "Base case: head == null || head.next == null. Find the middle using slow and fast (start fast = head.next so slow stops at the end of the left half), cut slow.next = null, recursively sort left and right, and merge two sorted lists.",
        code: `class Solution {
    public ListNode sortList(ListNode head) {
        if (head == null || head.next == null) return head;
        ListNode slow = head, fast = head.next;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        ListNode mid = slow.next;
        slow.next = null;
        ListNode left = sortList(head);
        ListNode right = sortList(mid);
        return merge(left, right);
    }

    private ListNode merge(ListNode a, ListNode b) {
        ListNode dummy = new ListNode(0), tail = dummy;
        while (a != null && b != null) {
            if (a.val <= b.val) {
                tail.next = a;
                a = a.next;
            } else {
                tail.next = b;
                b = b.next;
            }
            tail = tail.next;
        }
        tail.next = (a != null) ? a : b;
        return dummy.next;
    }
}`,
      },
    ],
  },
];

export const linkedListPracticeTab = {
  id: "linkedListPractice",
  label: "Practice Sheet",
  colorVar: tokens.accent3,
  sections: [
    {
      id: "linkedListPracticeSec",
      labelText: "Pattern Sheet",
      labelColor: tokens.accent3,
      title: "Pattern-Wise Practice Sheet",
      navLabel: "Practice Sheet",
      render: () => <PatternProblems groups={GROUPS} accent={tokens.accent3} />,
    },
  ],
};
