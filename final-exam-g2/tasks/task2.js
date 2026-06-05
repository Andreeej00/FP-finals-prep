// ************ TASK DESCRIPTION ************

/* (10 points) Write a function square(n) that returns the square of the number n.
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
const loggedSquare = addLogging(square);
loggedSquare(5);
*/
//Calling function with argument(s):
//5
//Function returned: 25


// TODO
const square = n => n * n;

// wrap fn so each call logs its arguments and result, then returns the result
const addLogging = fn => (...args) => {
    console.log("Calling function with argument(s):");
    console.log(...args);
    const result = fn(...args);
    console.log("Function returned: " + result);
    return result;
};

// Below this comment any modification is prohibited.
module.exports = {square, addLogging};