// ************ TASK DESCRIPTION ************


/*
*    (14 points) Write a recursive function factorial(n, memo) that returns the factorial of n.
*    Use memoization to improve performance.
*
*    The factorial function is defined as:
*      factorial(0) = 1
*      factorial(n) = n * factorial(n - 1) for n > 0
*
*    Use a `memo` object to store already computed values.
*
*  Examples:
*   factorial(0, {})    // 1
*   factorial(1, {})    // 1
*   factorial(5, {})    // 120
*   factorial(7, {})    // 5040
*   factorial(10, {})   // 3628800
*/

// TODO: Implement the function below
function factorial(n, memo = {}) {
    if (n in memo) return memo[n]; // reuse already computed value
    if (n === 0) return 1;
    memo[n] = n * factorial(n - 1, memo); // store before returning 5 * 4 ! = 5 * 4 * 3! = 5 *4 *3 *2!
    return memo[n];
}



// Below this comment any modification is prohibited.
module.exports = factorial;