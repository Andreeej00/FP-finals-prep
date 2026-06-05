// ************ TASK DESCRIPTION ************

// (10 points) Create a function sayHi(name, language) that returns a greeting message like:
// "Hi NAME!" (English), "Hola NAME!" (Spanish), or "Salut NAME!" (French).
// Then, write a curried function hiIn(lang) that fixes the language and returns another function waiting for the name.

/*
* const inFrench = hiIn("French");
* console.log(inFrench("Nina")); // "Salut Nina!"
*/
function sayHi(name, language){
    if (language === "Spanish") return `Hola ${name}!`;
    if (language === "French") return `Salut ${name}!`;
    return `Hi ${name}!`;
}

console.log(sayHi("Adnan", "English"))

// fix the language first, then wait for the name
const hiIn = language => name => sayHi(name, language);






// Below this comment any modification is prohibited. 
module.exports = { sayHi, hiIn };