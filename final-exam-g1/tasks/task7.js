// ************ TASK DESCRIPTION ************
//? Strategy

/*
*   (8 points) Write a function `operate` that:
*   - Takes a function `strategy`, and two numbers `a` and `b`
*   - Applies the strategy function to `a` and `b`
*   - Returns the result
*
*? Example:
*? operate((x, y) => x + y, 2, 3) → 5
*? operate((x, y) => x * y, 2, 3) → 6
*/

// TODO: Implement operate


function operate(strategy, a, b){
    return strategy(a,b); // fn(...args)
}

const sum = (a,b) => a+b;

console.log(operate(sum,2,3));


// Below this comment any modification is prohibited.
module.exports = { operate };