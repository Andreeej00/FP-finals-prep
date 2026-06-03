// ************ TASK DESCRIPTION ************

/* (10 points) Write a function greet(name) that returns "Hello, name!".
   Create a higher-order function addLogging(fn) that:
    Accepts a function fn
    Returns a new function that:
    Logs the input arguments
    Calls the original function
    Logs the return value
    Returns the result
    Use addLogging to wrap the square function.
*/

//Sample test and output: 
/*
const loggedGreet = addLogging(greet);
loggedGreet("Alice");
*/
//Calling function with argument(s):
//Alice
//Function returned: Hello, Alice!


// TODO
const greet = name => `Hello, ${name}!`;

// wrap fn so each call logs its arguments and result, then returns the result
const addLogging = fn => (...args) => {
    console.log("Calling function with argument(s):");
    console.log(...args);
    const result = fn(...args);
    console.log("Function returned: " + result);
    return result;
};
// Below this comment any modification is prohibited. 
module.exports = {greet, addLogging};