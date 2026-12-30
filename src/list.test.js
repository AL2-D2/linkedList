import { LinkedList } from "./list.js";
import { Node } from "./node.js";

describe("last value", () => {
    test("return last value of the list (empty)", () => {
        const list = new LinkedList();

        const actual = list.tail();
        const expected = undefined;

        expect(actual).toBe(expected);
    });

    test("return last value of the list", () => {

        const node = new Node(5);
        const list = new LinkedList(node);

        const actual = list.tail().data;
        const expected = 5;

        expect(actual).toBe(expected);
    });
});

describe("first value", () => {
    test("return first value of the list (empty)", () => {
        const list = new LinkedList();

        const actual = list.first();
        const expected = undefined;

        expect(actual).toBe(expected);
    });

    test("return first value of the list", () => {

        const node = new Node(53);
        const node2 = new Node(7);
        const node3 = new Node(4);
        const node4 = new Node(14);

        node.next = node2;
        node2.next = node3;
        node3.next = node4;

        const list = new LinkedList(node);

        const actual = list.first().data;
        const expected = 53;

        expect(actual).toBe(expected);
    });
});

test("returns the size of a list", () => {
    const node1 = new Node(53);
    const node2 = new Node(7);
    const node3 = new Node(4);
    const node4 = new Node(14);
    const node5 = new Node(1423);
    const node6 = new Node(135);

    node1.next = node2;
    node2.next = node3;
    node3.next = node4;
    node4.next = node5;
    node5.next = node6;

    const list = new LinkedList(node1);

    const actual = list.size();
    const expected = 6;

    expect(actual).toBe(expected);
});

test("returns the node at given index", () => {
    const node = new Node(53);
    const node2 = new Node(7);
    const node3 = new Node(4);
    const node4 = new Node(14);

    node.next = node2;
    node2.next = node3;
    node3.next = node4;

    const list = new LinkedList(node);

    const actual = list.at(2).data;
    const expected = 4;

    expect(actual).toBe(expected);
});

describe("index finding", () => {

    test("finds index of a value", () => {
        const node = new Node(53);
        const node2 = new Node(7);
        const node3 = new Node(4);
        const node4 = new Node(14);

        node.next = node2;
        node2.next = node3;
        node3.next = node4;

        const list = new LinkedList(node);

        const actual = list.findIndex(node3);
        const expected = 2;

        expect(actual).toBe(expected);
    });

    test("returns -1 if node is not available in the list", () => {
        const node = new Node(53);
        const node2 = new Node(7);
        const node3 = new Node(4);
        const node4 = new Node(14);
        const node5 = new Node(142);

        node.next = node2;
        node2.next = node3;
        node3.next = node4;

        const list = new LinkedList(node);

        const actual = list.findIndex(node5);
        const expected = -1;

        expect(actual).toBe(expected);
    });
});

describe("contain checks", () => {
    test("returns true if contains the node", () => {
        const node = new Node(53);
        const node2 = new Node(7);
        const node3 = new Node(4);
        const node4 = new Node(14);

        node.next = node2;
        node2.next = node3;
        node3.next = node4;

        const list = new LinkedList(node);

        const actual = list.contains(node3);
        const expected = true;

        expect(actual).toBe(expected);
    });

    test("returns false if contains the node", () => {
        const node = new Node(53);
        const node2 = new Node(7);
        const node3 = new Node(4);
        const node4 = new Node(14);
        const node5 = new Node(243);

        node.next = node2;
        node2.next = node3;
        node3.next = node4;

        const list = new LinkedList(node);

        const actual = list.contains(node5);
        const expected = false;

        expect(actual).toBe(expected);
    });
});

describe("shift", () => {
    test("removes the first element", () => {
        const node = new Node(53);
        const node2 = new Node(7);
        const node3 = new Node(4);
        const node4 = new Node(14);
        const node5 = new Node(243);

        node.next = node2;
        node2.next = node3;
        node3.next = node4;
        node4.next = node5;

        const list = new LinkedList(node);
        list.shift();
        const actual = list.head;
        const expected = node2;

        expect(actual).toBe(expected);
    });

    test("returns undefined if list is empty", () => {
        const list = new LinkedList();
        const actual = list.shift();
        const expected = undefined;

        expect(actual).toBe(expected);
    });

    test("returns the data of the removed element when removed", () => {
        const node = new Node(53);
        const node2 = new Node(7);
        const node3 = new Node(4);
        const node4 = new Node(14);
        const node5 = new Node(243);

        node.next = node2;
        node2.next = node3;
        node3.next = node4;
        node4.next = node5;

        const list = new LinkedList(node);

        const actual = list.shift();
        const expected = node.data;

        expect(actual).toBe(expected);
    });
});

describe("pop", () => {
    test("removes the last element", () => {
        const node = new Node(53);
        const node2 = new Node(7);
        const node3 = new Node(4);
        const node4 = new Node(14);
        const node5 = new Node(243);

        node.next = node2;
        node2.next = node3;
        node3.next = node4;
        node4.next = node5;

        const list = new LinkedList(node);
        list.pop();
        const actual = list.tail();
        const expected = node4;

        expect(actual).toBe(expected);
    });

    test("returns undefined if list is empty", () => {
        const list = new LinkedList();
        const actual = list.pop();
        const expected = undefined;

        expect(actual).toBe(expected);
    });

    test("returns the data of the removed element when removed", () => {
        const node = new Node(53);
        const node2 = new Node(7);
        const node3 = new Node(4);
        const node4 = new Node(14);
        const node5 = new Node(243);

        node.next = node2;
        node2.next = node3;
        node3.next = node4;
        node4.next = node5;

        const list = new LinkedList(node);
        const actual = list.pop();
        const expected = node5.data;

        expect(actual).toBe(expected);
    });
});

describe("append / prepend", () => {
    test("appends", () => {
        const node1 = new Node(53);
        const node2 = new Node(7);
        const node3 = new Node(4);
        const node4 = new Node(14);

        node1.next = node2;
        node2.next = node3;
        node3.next = node4;

        const list = new LinkedList(node1);
        list.append("im the last one now.");
        const actual = list.tail().data;
        const expected = "im the last one now.";

        expect(actual).toBe(expected);
    });

    test("prepends", () => {
        const node1 = new Node(53);
        const node2 = new Node(7);
        const node3 = new Node(4);
        const node4 = new Node(14);

        node1.next = node2;
        node2.next = node3;
        node3.next = node4;

        const list = new LinkedList(node1);
        list.prepend("im the first one now.");
        const actual = list.first().data;
        const expected = "im the first one now.";

        expect(actual).toBe(expected);
    });
});

describe("toString", () => {
    test("returns empty string when list is empty", () => {
        const list = new LinkedList();
        const actual = list.toString();
        const expected = "";

        expect(actual).toBe(expected);
    });

    test("makes list elements string", () => {
        const node1 = new Node(53);
        const node2 = new Node(7);
        const node3 = new Node(4);
        const node4 = new Node(14);

        node1.next = node2;
        node2.next = node3;
        node3.next = node4;

        const list = new LinkedList(node1);
        const actual = list.toString();
        const expected = "( 53 ) -> ( 7 ) -> ( 4 ) -> ( 14 ) -> null";

        expect(actual).toBe(expected);
    });
});

describe("insertAt", () => {
    test("throws RangeError when index is out of bounds", () => {
        const node1 = new Node(53);
        const node2 = new Node(7);
        const node3 = new Node(4);
        const node4 = new Node(14);

        node1.next = node2;
        node2.next = node3;
        node3.next = node4;

        const list = new LinkedList(node1);


        expect(() => { list.insertAt(6, 52, 12, 42) }).toThrow(RangeError);
    });

    test("inserts given elements in given index", () => {
        const node1 = new Node(53);
        const node2 = new Node(7);
        const node3 = new Node(4);
        const node4 = new Node(14);

        node1.next = node2;
        node2.next = node3;
        node3.next = node4;

        const list = new LinkedList(node1);
        list.insertAt(1, 53, 23, 123);
        const actual = list.toString();
        const expected = "( 53 ) -> ( 53 ) -> ( 23 ) -> ( 123 ) -> ( 7 ) -> ( 4 ) -> ( 14 ) -> null";

        expect(actual).toBe(expected);
    });
});

describe("removeAt", () => {
    test("throws RangeError when index is out of bounds", () => {
        const node1 = new Node(53);
        const node2 = new Node(7);
        const node3 = new Node(4);
        const node4 = new Node(14);

        node1.next = node2;
        node2.next = node3;
        node3.next = node4;

        const list = new LinkedList(node1);


        expect(() => { list.removeAt(-1) }).toThrow(RangeError);
    });

    test("removes element at the given", () => {
        const node1 = new Node(53);
        const node2 = new Node(7);
        const node3 = new Node(4);
        const node4 = new Node(14);

        node1.next = node2;
        node2.next = node3;
        node3.next = node4;

        const list = new LinkedList(node1);
        list.insertAt(1, 53, 23, 123);
        list.removeAt(3);
        const actual = list.toString();
        const expected = "( 53 ) -> ( 53 ) -> ( 23 ) -> ( 7 ) -> ( 4 ) -> ( 14 ) -> null";

        expect(actual).toBe(expected);
    });
});

test("last test", () => {
    const list = new LinkedList();

    list.append("dog");
    list.append("cat");
    list.append("parrot");
    list.append("hamster");
    list.append("snake");
    list.append("turtle");

    expect(list.toString()).toBe("( dog ) -> ( cat ) -> ( parrot ) -> ( hamster ) -> ( snake ) -> ( turtle ) -> null");
});