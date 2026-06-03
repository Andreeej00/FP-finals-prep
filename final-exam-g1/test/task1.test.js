// Modification of this file is prohibited and will result in getting 0 points from the assignment.
const doubleArray = require("../tasks/task1");

describe("doubleArray function", () => {
    test("should return a new array with doubled values", () => {
        expect(doubleArray([1, 2, 3])).toEqual([2, 4, 6]);
        expect(doubleArray([-1, 0, 5])).toEqual([-2, 0, 10]);
    });

    test("should not modify the original array", () => {
        const input = [1, 2, 3];
        const inputCopy = [...input];
        doubleArray(input);
        expect(input).toEqual(inputCopy);
    });

    test("should return an empty array when given an empty array", () => {
        expect(doubleArray([])).toEqual([]);
    });

    test("should always return the same output for the same input", () => {
        const input = [1, 2, 3];
        expect(doubleArray(input)).toEqual(doubleArray(input));
    });
});