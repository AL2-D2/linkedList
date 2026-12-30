import { Node } from "./node.js";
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

    at(index) {
        let currentNode = this.head;
        if (currentNode) {
            for (let i = 0; i < index; i++) {
                currentNode = currentNode.next;
            }
        }
        return currentNode;
    }

    findIndex(value) {
        let index = 0;
        let currentNode = this.head;

        if (!(value instanceof Node)) {
            return -1;
        }

        if (currentNode) {
            while (currentNode !== value) {
                index++;

                if (currentNode.next === null) {
                    return -1;
                }
                currentNode = currentNode.next;
            }
            return index;
        }
    }

    contains(value) {
        if (this.findIndex(value) !== -1) {
            return true;
        }
        return false;
    }

    shift() {
        if (!this.head) {
            return;
        }

        let removedNode = this.head;
        this.head = this.head.next;
        return removedNode.data;
    }

    pop() {
        if (!this.head) {
            return;
        }

        const lastNode = this.tail();
        const secondLastNode = this.at(this.findIndex(lastNode) - 1);
        secondLastNode.next = null;

        return lastNode.data;
    }

    append(value) {
        const node = new Node(value);
        const lastNode = this.tail();
        if (lastNode) {
            lastNode.next = node;
        }
        else {
            this.head = node;
        }
    }

    prepend(value) {
        const node = new Node(value);
        const exFirstNode = this.head;
        this.head = node;
        node.next = exFirstNode;
    }

    toString() {
        let currentNode = this.head;
        if (!this.head) {
            return "";
        }
        let finalString = "";

        while (currentNode !== null) {
            const stringData = currentNode.data.toString();
            finalString += `( ${stringData} ) -> `
            currentNode = currentNode.next;
        }

        finalString += "null";
        return finalString;
    }

    insertAt(index, ...values) {
        if (index < 0 || index > this.findIndex(this.tail())) {
            throw new RangeError();
        }

        if (index !== 0) {
            const exitIndexNode = this.at(index);
            let entranceIndexNode = this.at(this.findIndex(exitIndexNode) - 1);

            for (let i = 0; i < values.length; i++) {
                const node = new Node(values[i]);
                entranceIndexNode.next = node;
                entranceIndexNode = node;
            }

            this.tail().next = exitIndexNode;
        }
    }

    removeAt(index) {
        if (index < 0 || index > this.findIndex(this.tail())) {
            throw new RangeError();
        }

        const removedNode = this.at(index);
        const beforeRemovedNode = this.at(this.findIndex(removedNode) - 1);

        beforeRemovedNode.next = removedNode.next;
    }
}