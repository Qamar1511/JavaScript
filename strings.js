let name = "Qamar";
name[0]="k";
console.log(name); // Qamar --> because string is immutable , original string can not be changed  -> so name[0]=k does not modify original string..
 // we can change it using slice method..
 name = "k" + name.slice(1); //we will read slice in details

console.log(name);

//example
let word ="Hello"
word = word +" world"
console.log(word);

// in this we are not changing the string , we are creating new string ..

//example
str = "javascript"
console.log(str.length); //print length
console.log(str[4]);        // 4th index is S
console.log(str[str.length-1]); // 10-1=9th index = t

str = str + " Developer"        
console.log(str);                 // Javascript developer
console.log(typeof str);    //string




