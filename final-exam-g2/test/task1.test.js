// Modification of this file is prohibited and will result in getting 0 points from the assignment.
const removeVowels = require("../tasks/task1");

describe("removeVowels function", () => {
    test("should remove vowels from a word", () => {
        expect(removeVowels("hello")).toBe("hll");
        expect(removeVowels("world")).toBe("wrld");
    });

    test("should remove vowels regardless of case", () => {
        expect(removeVowels("Hello")).toBe("Hll");
        expect(removeVowels("AeIoU")).toBe("");
    });

    test("should not modify the original input", () => {
        const input = "javascript";
        const copy = input; // Save original state
        removeVowels(input);
        expect(input).toBe(copy); // Ensure input is unchanged
    });

    test("should return the same result for the same input", () => {
        expect(removeVowels("Functional")).toBe(removeVowels("Functional"));
    });

    test("should return an empty string if input contains only vowels", () => {
        expect(removeVowels("aeiou")).toBe("");
        expect(removeVowels("AEIOU")).toBe("");
    });

    test("should return the same string if it contains no vowels", () => {
        expect(removeVowels("rhythm")).toBe("rhythm");
    });

    test("should handle an empty string", () => {
        expect(removeVowels("")).toBe("");
    });
});