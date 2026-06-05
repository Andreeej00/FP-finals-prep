// ************ TASK DESCRIPTION ************

/*
*   (12 points) Write a curried function `freezeAndAppend` that:
*   - Takes a value and an array
*   - Returns a **new frozen array** with the value added at the end
*   - The original array must not be modified
*
*? Example:
*? freezeAndAppend(4)([1, 2, 3]) → [1, 2, 3, 4]
*/

// TODO: Implement freezeAndAppend
function freezeAndAppend (val) {
    // new frozen array with val at the end; original is left untouched
    return arr => Object.freeze([...arr, val]);
}




// Below this comment any modification is prohibited.
module.exports = { freezeAndAppend };