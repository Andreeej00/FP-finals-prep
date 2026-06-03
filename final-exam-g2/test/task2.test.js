// Modification of this file is prohibited and will result in getting 0 points from the assignment.

const { square, addLogging } = require("../tasks/task2");

describe("square function", () => {
    test("should return correct square of the number", () => {
        expect(square(2)).toBe(4);
        expect(square(-3)).toBe(9);
        expect(square(0)).toBe(0);
    });

    test("should return a number", () => {
        expect(typeof square(5)).toBe("number");
    });
});

describe("addLogging higher-order function", () => {
    let consoleOutput = [];
    const mockedLog = output => consoleOutput.push(output);
    const originalConsoleLog = console.log;

    beforeEach(() => {
        consoleOutput = [];
        console.log = mockedLog;
    });

    afterEach(() => {
        console.log = originalConsoleLog;
    });

    test("should log arguments and result", () => {
        const loggedSquare = addLogging(square);
        const result = loggedSquare(4);

        expect(result).toBe(16);
        expect(consoleOutput).toContainEqual("Calling function with argument(s):");
        expect(consoleOutput).toContainEqual(4); // Argument logged as number
        expect(consoleOutput).toContainEqual("Function returned: 16");
    });

    test("should return a function", () => {
        const logged = addLogging(square);
        expect(typeof logged).toBe("function");
    });

    test("should work consistently for multiple calls", () => {
        const loggedSquare = addLogging(square);
        expect(loggedSquare(5)).toBe(25);
        expect(loggedSquare(10)).toBe(100);
    });
});
