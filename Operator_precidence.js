// Operator Precedence kya hota hai?
// Jab ek expression mein multiple operators hote hain, toh JavaScript decide karta hai ki sabse pehle kaunsa operation perform hoga. Isi priority ko Operator Precedence kehte hain.
{
  let result = 10 + 5 * 2;
  console.log(result);
  //JavaScript mein multiplication (*) ki priority addition (+) se zyada hoti hai
  //phele hoga 5*2=10 then 10+10=20
}
/**
Important priority order

Operator	        Priority
()	                Highest
**	                  High
*, /, %	             Medium
+, -	             Lower
=,assignment	     Lower
 */
// Parentheses () ka use karke hum priority change kar sakte hain.
let result = (10 + 5) * 2;
console.log(result); //30
// *, /, %, +, - ki same precedence wale operations mein generally left to right calculation hoti hai.

// Exponentiation (**) right to left execute hota ha
{
  let a = 2 ** (3 ** 2);

  console.log(a);
  /**
   3^2=9,
   2^9=512
      */
}
{
  let x = 3 ** (2 ** 2);

  console.log(x); // 2^2=4, 3^4=81
}
{
  let a = ((5 + 3) * 2 ** 2) / 4 - 6; //8*4/4-6=32/4-6=8-6=2

  console.log(a);
}
{
  let a = 10 + 2 ** 3 * 2 - 6 / 3; //10+8*2-6/3, = 10+16-2=24

  console.log(a);
}
{
let x = 50 - (5 + 5) * 2 ** 2 / 5 + 3;
//50-10*4/5+3=50-40/5+3=50-8+3=42+3=45
console.log(x);
}
{
    let a = 2 ** 3 ** 2 / 8 + (10 - 4) * 3 - 5;
    // 512/8+6*3-5= 64+18-5=82-5=77
console.log(a);
}