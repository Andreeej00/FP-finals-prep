// ************ TASK DESCRIPTION ************

// (16 points) Process a given array of integers with the following **pipeline**:

/*
 ?      Keep only numbers divisible by 5
 ?      Subtract 2 from each remaining number
 ?      Find their average

 ?      Use tap (or a custom debug function) to log intermediate steps.
*/

// Input array: [3, 7, 8, 10, 15]

// Expected output: *PAY ATTENTION TO THE FORMAT OF THE LOGS AS THOSE ARE TESTED AS WELL*
//* Divisible by 5: [10, 15]  
//* After subtracting 2: [8, 13]  21 / 2
//* Average: 10.5  

// TODO

// if opted for the tap function, you have the boilerplate code below:
const tap = label => x => {
  // TODO: The tap function should log the label with the value, then return the original value.
  
  console.log(label, x); // log label and value as separate args
  return x;
};

const pipe = (...fns) => x => fns.reduce((v, fn) => fn(v), x); // x = input array

const divisibleBy5 = arr => arr.filter(x => x%5 == 0);
const substract2 = arr => arr.map(x => x-2);
// TODO finish the average function below:
const average = arr => (arr.reduce((value,base)=>value+base,0))/arr.length; 
  
const process = pipe(
  divisibleBy5,
  tap('Divisible by 5:'),
  substract2,
  tap('After subtracting 2:'),
  average,
  tap('Average:')
);

console.log(process([3, 7, 8, 10, 15]));






// Below this comment any modification is prohibited. 
module.exports = process;