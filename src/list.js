export class LinkedList {
    constructor(head = undefined) {
        this.head = head;
    }

    first() {
        return this.head;
    }

    tail() {
        let lastNode = this.head;
        if (lastNode) {
            while (lastNode.next) {
                lastNode = lastNode.next;
            }
        }
        return lastNode;
    }

    size() {
        let size = 0;
        let lastNode = this.head;

        while (lastNode) {
            size++;
            lastNode = lastNode.next;
        }
        return size;
    }
}