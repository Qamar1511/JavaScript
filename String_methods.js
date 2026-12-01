//To upperCase --> It is used to create all lowercase letter stings into upeercase letters

let names = "qamar shabir"
let result = names.toUpperCase()
console.log(names);
console.log(result);

//it converts lowercase letters to uppercase
//it does not modify original string because strings are immutable
//it returns new string

//practice 1

let city = "jammu and kashmir"
let results = city.toUpperCase();
console.log(results);       //JAMMU AND KASHMIR
console.log(city);          //jammu and kashmir

//practice 2

let language = "javaScript"
language.toUpperCase();
console.log(language); //javaScript--> because it can not change original string , strings are immutable
//Because we called toUpperCase() but didn't store its returned value anywhere.

//we can update it using this
language= language.toUpperCase()
console.log(language);//JAVASCRIPT

//practice 3
let country = "india"
let result1 = country.toUpperCase()
console.log(country===result1); //false--> because both are string but there values different and === strict check type and values
console.log(result1);       //string

//practice question 4
let name = "Qamar";

let result2 = name.toUpperCase();

console.log(result2.length);    //5
console.log(result2[0]);    //Q
console.log(name[0]);   //Q

//toLowerCase()--> string method / properties that convert all uppercase letters into lowercase in string

let language1 = "JAVASCRIPT"
let ans = language1.toLowerCase()
console.log(ans);

//practice question
let name2 = "QuAmAr ShAbIr";
console.log(name2.toLowerCase());   //Quamar Shabir
console.log(name2);     //QuAmAr ShAbIr;

//practice question
let text = "HELLO WORLD";

let result3 = text.toLowerCase();

console.log(result3 === text); //false -> because their values are different
console.log(typeof result);     //string

// toUpperCase() converts all lowercase letters into uppercase.
// toLowerCase() converts all uppercase letters into lowercase.
// Both return a new string and leave the original string unchanged.