/*
Data Types — Boolean
1. Boolean kya hota hai?
Boolean ek primitive data type hai jiske sirf 2 possible values hote hain:
- true
- false 
Boolean ka use conditions check karne aur decisions lene ke liye hota hai.
*/

//Example
let isLoggedin = true;
let isAdmin = false;

console.log(isLoggedin);
console.log(isAdmin);
console.log(typeof isAdmin);
console.log(typeof isLoggedin);

// 2. Boolean values kaise milti hain?
// Comparison operators ka result bhi Boolean hota hai.

console.log(10 > 5); // true
console.log(10 < 5); // false
console.log(10 == 10); // true
console.log(10 === "10"); // false
{
  console.log(20 > 10); //true
  console.log(5 === "5"); //false
  console.log(15 <= 15); //true
  console.log(100 != 100); //false
  console.log(typeof false); //boolean
}
{
  console.log(10 == "10"); // true
  console.log(10 === "10"); // false

  console.log(10 != "10"); // false
  console.log(10 !== "10"); // true
}
{
  console.log(10 >= 10); //true
  console.log(20 !== "20"); //true
  console.log(5 != "5"); //false
  console.log(8 < 3); //false
  console.log("Qamar" === "Qamar"); //true
}
{
  console.log(Boolean(0)); // false
  console.log(Boolean("")); // false
  console.log(Boolean(null)); // false

  console.log(Boolean(10)); // true
  console.log(Boolean("Qamar")); // true
  console.log(Boolean("0")); // true
  console.log(Boolean([])); // true
  //   Important: "0" ek non-empty string hai, isliye Truthy hai. Lekin 0 Falsy hai
}
{
  console.log(Boolean("")); //false
  console.log(Boolean(" ")); //true
  console.log(Boolean(0)); //false
  console.log(Boolean("0")); //true
  console.log(Boolean(-1)); //true
}
{
  console.log(Boolean("false")); //true --> string
  console.log(Boolean("null")); //true-->string
  console.log(Boolean(null)); //false
  console.log(Boolean(undefined)); //false
  console.log(Boolean(NaN)); //false
  //   Important rule: JavaScript mein string ke andar likha hua "false" bhi Truthy hota hai. Boolean conversion content nahi, value ki type aur nature check karta hai.
}
{
  let a = 10;
  let b = 20;

  console.log(a < b); //true
  console.log(a === "10"); //false
  console.log(Boolean(a > b)); //false
  console.log(Boolean(a - b)); //true
}
{
  console.log(Boolean("")); //false
  console.log(Boolean("false")); //true
  console.log(Boolean(0 == false)); //true
  console.log(Boolean(0 === false)); //false
}
{
  console.log("" == false);//true
  console.log("0" == false);//true
  console.log(" " == false);//true
  console.log(null == false);//false
  console.log(undefined == false);//false
}
{
    console.log(null == 0);//false
console.log(undefined == null);//true
console.log("0" == 0);//true
}
