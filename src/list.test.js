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