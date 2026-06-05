// ************ TASK DESCRIPTION ************

/*
*   (12 points) Write a curried function `freezeAndPrepend` that:
*   - Takes a value and an array
*   - Returns a **new frozen array** with the value added at the beginning
*   - The original array must not be modified
*
*? Example:
*? freezeAndPrepend(0)([1, 2, 3]) → [0, 1, 2, 3]

[1,2,3] => [4,1,2,3]
arr[0] = 3 => [4,1,2,3] jer je freezovan
*/

// TODO: Implement freezeAndPrepend
function freezeAndPrepend (val) {
    // new frozen array with val at the front; original is left untouched
    return arr => Object.freeze([val, ...arr]);
}



// Below this comment any modification is prohibited.
module.exports = { freezeAndPrepend };