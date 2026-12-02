//startsWith check whether a string begin with particular word or character
let message =  "Hello Qamar"
console.log(message.startsWith("Hello"));   //true
console.log(message.startsWith("Qamar"));   //false

//it also returns a boolean value and it is also case sensitve

//Practice

let language ="JavaScripts"
console.log(language.startsWith("Java"));   //true
console.log(language.startsWith("Scripts"));//false
console.log(language.startsWith("java"));//false -->case sensitive


// "Java" is at the beginning → true.
// "Script" is not at the beginning → false.
// "java" has the wrong capitalization → false

let email = "qamar@gmail.com";

console.log(email.startsWith("qamar"));//true
console.log(email.startsWith("gmail"));//false
console.log(email.startsWith("Q"));//false