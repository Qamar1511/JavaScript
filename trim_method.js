//Trim in strings --> it removes extra whitespaces fom begining andf end of the string , it does not remove spaces between the words , only from start and end

//example
let names = "   Qamar Shabir    "
let result = names.trim()
console.log(result);    //Qamar shabir , it removes startinf and ending spaces but the space between the words still remains
//Notice that the spaces between Qamar and Shabir remain.

// Practice question 1

let city = "    jammu   "
let res = city.trim()
console.log(res);
console.log(city);

// trim() removes spaces from the beginning and end.
// It returns a new string.
// It does not modify the original string.

//practice question 2
let text = "   Hello   World   ";

let result1 = text.trim();

console.log(result1);//Hello   World
console.log(result1.length);//13

// trim() removes spaces only from the beginning and end.
// It preserves spaces between words.
// It does not change uppercase/lowercase letters.

//practice question 3
let username = "   Qamar   "
let result2= username.trim().toUpperCase(); //Notice that we can chain multiple string methods together.
console.log(result2);//QAMAR
console.log(username);//   Qamar   

