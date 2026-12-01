//in javascript datatypes tell us which type of data is stored in a variable
//example

let name = "qamar"  //string data type
let age = 25        //number data type
let isstudent = true;//bolean data type

// There are two types of datatype
//1. primitive datatypes
//There are 7 primitive data types in javascript

/*    string --> "Qamar
      number --> 123
      bolean --> true, false
      undefined --> undefined,
      Null  --> null, 
      bigint --> 123n,
      symbol --> symbol("id")

" */

// 1. string datatype --> textual data like name , city etc
 let username = "qamar"
 let city = "jammu"

//  we can write string in single quotes '', double quotes "" and backticks ``

let a = 25;
let b = "25"
 console.log(typeof(a));  //number
 console.log(typeof(b));  //string

 let firstName = "Qamar"
 let lastName = "shabir"
 let age1 = "25";

 console.log(typeof(firstName)); // string datatype because ot is in double quotes     
 console.log(typeof(lastName)); // string datatype because ot is in double quotes
 console.log(typeof(age1)); // string datatype because ot is in double quotes
 
 // String concatenation
 // when we use + operator to join two strings then it is called string concatenation

 let Fname = "Qamar"
 let Lname = "shabir"
  let FullName = Fname + Lname;
  console.log(FullName);
  
  //Practice 2 – String Concatenation
 let city1 = "Jammu"
 let country = "India"
 let res = city1 + "," + country
 console.log("i live in " +res);
 
 //Practice 3 – Combining Multiple Strings

 let FirName = "Qamar"
 let age2 = 25;
 let city2 = "jammu"
 console.log("My name is "+ FirName + ", i am "+ age2 +",i live in "+city2);
 

 // In Javascript the modern method of combining the string is template literal `` and ${}is used for variables 

 let name1 = "Qamar"
 let ages = 25;
 console.log(`my name is ${name1} and i am ${ages} years old`);
 
 //Practice 4:

 let product = "laptop"
 let price = 50000
 let brand = "hp"
 console.log(`I bought an ${brand} ${product} for ${price} rupees`);
 
  //Practice 4:
let c = "10";
let d = 20;
console.log(c+d);   // c is string and d is number so + perform concatenate
console.log(c-d);   // javascript convert string into number then perform operation - does not perform concatenation

//practice question
let e = "5";
let f = 2;

console.log(e * f);   //string automatically convert into number
console.log(e / f);  //string automatically convert into number
console.log(e + f); //string concatenate because of +

//practice question 

let g = "Hello";
let h = 10;

console.log(g + h); //hello10 because + concatenate
console.log(g - h); //nan -> Not a number 
console.log(g * h); //nan -> Not a number

//practice question

let name2 = "Qamar";

console.log(name2 + 10 + 20); //Qamar1020
console.log(10 + 20 + name2);   //30Qamar because first 10 + 20 then next + concatenate
console.log(10 + name2 + 20); //10Qamar20

//practice question

let i = "100";
let j = "200";

console.log(i + j);                         //concatenate
console.log(Number(i) + Number(j));         //convert into numbers then operation
console.log(i - j);                         //convert into numbers then perform operation

//practice question

let k = "10";
let l = 5;

console.log(k + l * 2);       //1010 -> l*2+k because of operator precidence
console.log((k + l) * 2);     //210  
console.log(k - l * 2);       //10-10=0

//Question 8 – Tricky
let m = "10";
let n = "20";

console.log(m + n - 5); // 1020-5=1015
console.log(m - n + 5); // 10-20+5=-5
console.log(m + n * 2);// 10+40=1040

let o = "5";
let p = 5;

console.log(o == p); // true because == is not strick checking of type
console.log(o === p);   //false because === is strick for type checking
console.log(typeof o);  //string
console.log(typeof p);  //number

let q = 0;
let r = false;
let s = "";

console.log(q == r); //true
console.log(q === r);//false
console.log(r == s); //true  //== convert empty string into 0 before conversion
console.log(r === s);//false  //=== checks data types too

let t = "0";
let u = false;

console.log(t == u);      // true ✅
console.log(t === u);     // false ✅
console.log(Boolean(t));  // true ❌ // in js every non empty string is true , even if it contain 0 or false

//example
Boolean("0");      // true
Boolean("false");  // true
Boolean("");       // false
Boolean("Hello");  // true

//Empty string = false; non-empty string = true.

let v = "";
let w = " ";

console.log(Boolean(v)); // false ✅ //"" is an empty string, so Boolean("") is false.
console.log(Boolean(w)); // true ❌ // " " contains one space. It's still a non-empty string, so Boolean(" ") is true.
console.log(v == w);     // false ❌   //"" == " " is false because both are strings and their contents are differen   