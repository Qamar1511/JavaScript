//Number data type is used in js top hold the numeric values, it includes whole numbers(integers), decimal numbers, negative numbers, aur zero

//Exmple
let age = 25;
let marks = 90;
console.log(age); //25
console.log(typeof age); //number
{
  //decimal
  let price = 99.99;
  let percentage = 85.5;
  console.log(price); //99.99
  console.log(typeof price); //number
}

{
  // Example 3: Negative numbers
  let temperature = -5;
  console.log(typeof temperature); //number
}
//in js there is no separate datatype for integer and decimal;Both have number datatype

{
  let a = 100;
  let b = 99.99;
  let c = -50;
  let d = 0;
  console.log(typeof a);
  console.log(typeof b);
  console.log(typeof c);
  console.log(typeof d);
}

/*

Operator	    Meaning 	                Example
+	            Addition	            10 + 5 = 15
-	            Subtraction	            10 - 5 = 5
*	            Multiplication	        10 * 5 = 50
/	            Division	            10 / 5 = 2
%	            Modulus (remainder)	    10 % 3 = 1
**	            Exponentiation	        2 ** 3 = 8

*/
//example

let a = 10;
let b = 3;
console.log(a / b); //3
console.log(a % b); //1

{
  let x = 17;
  let y = 5;

  console.log(x + y); //17+5=22
  console.log(x - y); //12
  console.log(x * y); //85
  console.log(x / y); //3.4
  console.log(x % y); //2
}
{
  //Ab ek tricky question
  let a = 10;
  let b = 3;

  console.log(a % b); //1
  console.log(b % a); //3
  console.log(20 % 4); //0
  console.log(7 % 2); //1
}
// Next concept: Exponentiation (**)
// ** ka use kisi number ki power calculate karne ke liye hota hai.

console.log(2 ** 3); // 8
console.log(5 ** 2); // 25
console.log(3 ** 3); // 27
{
  console.log(4 ** 2); //16
  console.log(2 ** 5); //32
  console.log(10 ** 3); //1000
}

// Next: Increment (++) and Decrement (--)
// Ye operators kisi variable ki value ko 1 se increase ya decrease karte hain.

//1. increment ++
{
  let a = 10;
  a++;
  console.log(a); // 11
}
//2. Decrement (--)
{
  let b = 10;
  b--;
  console.log(b); // 9
}
//Important: a++ ka matlab a = a + 1 aur b-- ka matlab b = b - 1.
{
  let x = 5;
  x++; //5+1 =6
  x++; //6+1=7
  x--; //7-1=6

  console.log(x); //6
}

//1. Postfix (x++)
let x = 5;
console.log(x++); //5
console.log(x); //6
//Pehle current value use hoti hai, phir increment hota hai.
{
  // 2. Prefix (++x)
  let x = 5;
  console.log(++x); //6
  console.log(x); //6
  //Pehle increment hota hai, phir updated value use hoti hai.
}
{
  let a = 10;

  console.log(a++); //10; then increment 10+1 =11
  console.log(++a); //11+1 =12
  console.log(a); //12
}
//Important interview point
// - a++ → Post-increment: pehle value use, phir increment.
// - ++a → Pre-increment: pehle increment, phir value use.
{
  let x = 5;

  console.log(x++ + ++x);//5 then x icrease by 1 ,then ++x = 1+6=7 => 7+5=12 
  console.log(x);//7
}
{
 let a = 3;
console.log(++a + a++);//4+4=8
console.log(a);//4+1=5


}
{
    let a = 10;

console.log(--a);//9
console.log(a);//9
}
{
    let x = 10;

console.log(x--);//10
console.log(x);//9
}
{
    let a = 5;

console.log(--a + a--);//4+4=8
console.log(a);//3
}
{
    let a = 5;

console.log(a++ + ++a - --a + a--);//5+7-6+6=12
console.log(a);//5
}
{
    let x = 3;

console.log(++x + x++ - --x + x--);//4+4-4+4=8
console.log(x);//3
}
{
    let n = 10;

console.log(n-- - --n + ++n + n++);1//10-8+9+9=20
console.log(n);//10
}