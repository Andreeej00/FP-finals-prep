// ************ TASK DESCRIPTION ************

// (6 points) Write a PURE function "removeVowels" that takes a string as a parameter and returns a string where the vowels are removed.



// TODO

// return a new string with all vowels (any case) removed
const removeVowels = str => str.replace(/[aeiou]/gi, "");
// / -- / start and end of regex, [] - each letter for itself checked
// g - apply to all occurences i - case insenstive, both lower and uppercase letter




// Below this comment any modification is prohibited. 
module.exports = removeVowels;