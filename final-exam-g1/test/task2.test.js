//Modification of this file is prohibited and will result in getting 0 points from the assignment.

const { greet, addLogging } = require("../tasks/task2");

describe("greet function", () => {
    test("should return correct greeting message", () => {
        expect(greet("Alice")).toBe("Hello, Alice!");
        expect(greet("Bob")).toBe("Hello, Bob!");
        expect(greet("")).toBe("Hello, !");
    });

    test("should return a string", () => {
        expect(typeof greet("Charlie")).toBe("string");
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
        const loggedGreet = addLogging(greet);
        const result = loggedGreet("Alice");

        expect(result).toBe("Hello, Alice!");
        expect(consoleOutput).toContainEqual("Calling function with argument(s):");
        expect(consoleOutput).toContainEqual("Alice");

    });

    test("should return a function", () => {
        const logged = addLogging(greet);
        expect(typeof logged).toBe("function");
    });

    test("should work consistently for multiple calls", () => {
        const loggedGreet = addLogging(greet);
        expect(loggedGreet("Dana")).toBe("Hello, Dana!");
        expect(loggedGreet("Eli")).toBe("Hello, Eli!");
    });
});
