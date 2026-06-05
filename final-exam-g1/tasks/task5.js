// ************ TASK DESCRIPTION ************

/*
*    (14 points) Write a recursive function `fib(n, memo)` that returns the nth Fibonacci number.
*    Use memoization to improve performance.
*
*    The Fibonacci sequence is defined as:
*      fib(0) = 0
*      fib(1) = 1
*      fib(n) = fib(n - 1) + fib(n - 2)
*
*    Use a `memo` object to store already computed values.
*
*  Examples:
*  fib(5, {})  => 5    // (0, 1, 1, 2, 3, 5)
*  fib(10, {}) => 55
*  fib(0, {})  => 0
*  fib(1, {})  => 1
*/


// TODO: Implement the function below

function fib(n , memo = {}) {
    if (n in memo) return memo[n]; // reuse already computed value
    if (n === 0) return 0;
    if (n === 1) return 1;
    memo[n] = fib(n - 1, memo) + fib(n - 2, memo); // store before returning 
    return memo[n];
}

// Below this comment any modification is prohibited.
module.exports = fib;