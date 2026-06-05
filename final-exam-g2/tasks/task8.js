// ************ TASK DESCRIPTION ************
//? Try Monad

/*
*   (24 points) You are working with risky code that may throw errors during execution.
*
*   Implement a `Try.of(() => expr, errorMsg)` function that:
*   - Executes the expression passed as a function
*   - Returns Right(value) if successful
*   - Returns Left(errorMsg) if an error is thrown
*
*   In addition to `Try`, you must implement the `Left` and `Right` classes to wrap
*   the result or error. These classes are part of the Either monad pattern.
*
*   `Right(x)` should:
*   - Hold a successful value
*   - Implement `.map(fn)` to transform the value using the provided function
*   - Implement `.toString()` that returns: Right(value)
*
*   `Left(x)` should:
*   - Hold an error message or failed value
*   - Ignore `.map(fn)` and return itself
*   - Implement `.toString()` that returns: Left(error)
*
*? Examples:
*? Try.of(() => JSON.parse('{"x":1}'), "Invalid JSON") → Right({ x: 1 })
*? Try.of(() => JSON.parse('{x:1}'), "Invalid JSON") → Left("Invalid JSON")
*/

// TODO: Implement Left and Right

// Left represents a failed computation
class Left {
  constructor(value) {
    this.value = value;
  }
  map(fn) {
    return this; // Left ignores map
  }
  toString() {
    return `Left(${this.value})`;
  }
}

// Right represents a successful computation
class Right {
  constructor(value) {
    this.value = value;
  }
  map(fn) {
    return new Right(fn(this.value)); // transform the wrapped value
  }
  toString() {
    return `Right(${this.value})`;
  }
}

const Try = {
  of: (fn, errorMsg) => {
    try {
      return new Right(fn());
    } catch (_) {
      return new Left(errorMsg);
    }
  }
};

function return5(){
  return error;
}
console.log(Try.of(return5, "unsuccesful"))

// Below this comment any modification is prohibited.
module.exports = { Try };