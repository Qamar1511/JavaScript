// includes () check a particular word or character exist in the string or not
//it return boolean :---> true or false

let message = "Welcome to javascript"
console.log(message.includes("javascript"));    //true
console.log(message.includes("python"));    //false

//Important: includes() is case-sensitive
//example

let sentence = "I am learning Javascript"
console.log(sentence.includes("learning")); //true
console.log(sentence.includes("Learnng"));  //false --> because it is case sensitive
console.log(sentence.includes("Java")); //true

//practice 2
let email = "qamar@gmail.com";

console.log(email.includes("@"));   //true
console.log(email.includes(".com"));//true
console.log(email.includes("Qamar"));//false-->case sensitive
console.log(email.includes("gmail"));//true

//practice question
let text = "JavaScript";

console.log(text.includes("Java")); //true
console.log(text.includes("java")); //false
console.log(text.includes("Script"));//true
console.log(text.includes("script"));//false

//includes() is case-sensitive. Uppercase and lowercase letters are treated differently.