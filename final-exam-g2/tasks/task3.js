// ************ TASK DESCRIPTION ************

// (10 points) Create a generic curry2f function that curries any two-argument function from left to right.

/*
    Usage example:
* const curriedAnnounce = curry2f(announce/fn);
* const annaAnnounce = curriedAnnounce("Anna/a");
* console.log(annaAnnounce("teaching/b")); // Anna is teaching
*/



// TODO

// curry a two-argument function: take the first arg, then the second
const curry2f = fn => a => b => fn(a, b);


// Below this comment any modification is prohibited. 
module.exports = curry2f;