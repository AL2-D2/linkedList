export class LinkedList {
    constructor(head = null) {
        this.head = head;
    }

    tail() {
        let lastNode = this.head;
        if (lastNode === null) {
            return;
        }
        else {
            while (lastNode.next) {
                lastNode = lastNode.next;
            }
        }
        return lastNode;
    }
}