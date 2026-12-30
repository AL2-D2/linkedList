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
})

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
})
