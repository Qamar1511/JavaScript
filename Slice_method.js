//Slice is used to extract portion of a string. it returns the new string without changing the original string
//syntax..

// String.slice(start, end)
//start -->index from where extraction begin (included)
//end --> index where extraction stops (excluded)

//Example 1
{
    let names = "javaScripts"
let result = names.slice(0,4) //index 0 included, index 4 excluded
console.log(result);//java
}

//example 2

{
    let language = "JavaScript"
let result = language.slice(4,10)
console.log(result); //Script
console.log(language); //JavaScript
}

{
    let word = "Programming";

console.log(word.slice(0, 4));//prog
console.log(word.slice(3, 7));//gram
console.log(word.slice(4)); //ramming
}
//Important concept: slice() with one argument
//when you provide only start index to slice then slice will extract everything from that index to end index of the string

//example
{
    let names = "JavaScript"
    console.log(names.slice(4));//Script
    
}
//– Negative indexing
//  A negative index counts from the end of the string
{
    let language = "JavaScript"
    console.log(language.slice(-6));//Script
    console.log(language.slice(-6,-3));//Scr
    
}
/*
Character   	J	 a	 v	 a	 S	 c	 r	 i	 p	 t
Index	        0	 1	 2	 3	 4	 5	 6	 7	 8	 9
Negative index	-10	-9	-8	-7	-6	-5	-4	-3	-2	-1
*/

{
    let city = "Jammu Kashmir";

console.log(city.slice(-7)); //kahmir
console.log(city.slice(0, -8));//Jammu
console.log(city.slice(-7, -3));//Kash
}

{
    let str = "JavaScript";

console.log(str.slice(4));//Script
console.log(str.slice(4, 10));//Script
}

{
    let name = "Qamar Shabir";

let result = name.slice(0, 5); 

console.log(result);//Qamar
console.log(name);//Qamar Shabir
}

{
let fullName = "Qamar Shabir";

let firstName = fullName.slice(0, 5);//Qamar
let lastName = fullName.slice(6); //Shabir

console.log(firstName); //Qamar
console.log(lastName); //Shabir
console.log(fullName); //Qamar Shabir
}

{
 /*
 Use slice() to extract:
1. Username → qamar
2. Domain → gmail.com
*/
let email = "qamar@gmail.com";
let Username = email.slice(0,5)
let Domain = email.slice(6)
console.log(Username);
console.log(Domain);

}

{
// Sirf slice() use karke giftkartstore extract karo.
    let website = "www.giftkartstore.in";
    console.log(website.slice(4,17));
    
}

{
    let text = "JavaScript";
console.log(text.slice(-10, -4));//JavaSr
console.log(text.slice(4, -1));//Scrip
console.log(text.slice(-4));//ript
}