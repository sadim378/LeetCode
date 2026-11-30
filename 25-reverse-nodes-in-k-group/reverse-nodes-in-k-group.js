
var reverseKGroup = function(head, k) {
    let dummy = new ListNode(0);
    dummy.next = head;

    let groupPrev = dummy;

    while (true) {
        let kth = groupPrev;

        for (let i = 0; i < k && kth !== null; i++) {
            kth = kth.next;
        }

        if (kth === null) {
            break;
        }

        let groupNext = kth.next;

        let prev = groupNext;
        let curr = groupPrev.next;

        while (curr !== groupNext) {
            let temp = curr.next;
            curr.next = prev;
            prev = curr;
            curr = temp;
        }

        let temp = groupPrev.next;
        groupPrev.next = kth;
        groupPrev = temp;
    }

    return dummy.next;
};
