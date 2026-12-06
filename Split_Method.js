// Split() is used to divide a string into multiple parts. it returns that parts in aparticular array

//Syntax
// String.split(separator)

//separator tell us at which point we can divide the string
//Returned value is an array
//Original string can not be modified

{
    //Example 1: Space ke basis par split
    let name = "Qamar Shabir"
    let Result = name.split(" ")
    console.log(Result);
    
}
{
    // Example 2: Comma ke basis par split
    let fruits = "apple ,Banana,Orange"
    let result=fruits.split(",")
    console.log(result);
    
}
{
    //Example 3: Har character ko separate karna
    let word = "Hello"
    console.log(word.split(""));
    
}
{
    // divide emails into two parts use separator @
    let email = "qamar@gmail.com";
    let newMail = email.split("@")
    console.log(newMail[0]);
    console.log(newMail[1]);
    
}

{
    let word = "JavaScript";

console.log(word.split(""));
// [
//   'J', 'a', 'v', 'a',
//   'S', 'c', 'r', 'i',
//   'p', 't'
// ]
console.log(word.split("a"));//[ 'J', 'v', 'Script' ]
console.log(word.split(" "));//[ 'JavaScript' ]
}

{
    let text = "apple mango apple orange";

    console.log(text.split("apple"));//[ '', ' mango ', ' orange' ]
}
{
    let text = "red,blue,green,";

console.log(text.split(","));//[ 'red', 'blue', 'green', '' ]
console.log(text.split());//[ 'red,blue,green,' ]
console.log(text.split("", 3));//[ 'r', 'e', 'd' ]
}