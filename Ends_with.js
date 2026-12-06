//EndsWith is also a string property which shows us that a string ends with a particular word or character..
//example
let files ="resume.pdf"
console.log(files.endsWith("pdf")); //true 
console.log(files.endsWith("jpg")); //false

//it returns a bolean value and it is case sensitive

//Practice question 1
let website ="www.google.com"
console.log(website.endsWith("com"));   //true
console.log(website.endsWith("google"));    //false
console.log(website.endsWith("COM"));   //false -->COM has different capitalization

// Practice question 2
let fileName="javascript.js"
console.log(fileName.endsWith(".js")); //true
console.log(fileName.endsWith("script.js")); //true
console.log(fileName.endsWith("javaScript.js"));   //false
/*
Mixed practice: String methods
Now let's combine the methods we've studied:
- toUpperCase()
- toLowerCase()
- trim()
- includes()
- startsWith()
- endsWith()
*/

let username = "   QamarShabir@gmail.com   ";
let email = username.trim().toLowerCase();
console.log(email);        //qamarshabir@gmail.com 
console.log(email.startsWith("qamar"));//true
console.log(email.includes("@"));   //true
console.log(email.endsWith(".com"));    //true
console.log(username);//   QamarShabir@gmail.com   

//Question 2 – Tricky
// Predict all 4 outputs:

let str = "javaScript Developer"
console.log(str.toUpperCase().includes("JAVA"));//true
console.log(str.toLowerCase().startsWith("java"));//true
console.log(str.trim().endsWith("developer"));//FALSE
console.log(str.includes("developer")); //false

//qustion
let name1 = "   QAMAR Shabir   ";
let result = name1.trim().toLowerCase() //qamar shabir
console.log(result.length);//12
console.log(result[0]);//q
console.log(result.includes("shabir"));//true
console.log(result.endsWith("QAMAR"));//false
console.log(name1);//   QAMAR Shabir  

// "Method chaining in JavaScript means calling multiple methods one after another on the same value. Each method returns a result that can be passed to the next method."

