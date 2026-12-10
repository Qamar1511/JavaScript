console.log(Number("25")); //25
console.log(Number("25.75")); //25.75
console.log(Number("Qamar")); //NaN
console.log(Number("")); //0
console.log(typeof Number("100")); //Number
{
  let a = "100";
  let b = "20.5";
  let c = "Hello";

  console.log(Number(a) + Number(b)); //120.5
  console.log(Number(a + b)); //10020.5
  console.log(Number(c) + 10); //NaN
}
{
  let x = "50";
  let y = "10";

  console.log(Number(x + y)); //5010
  console.log(Number(x) + Number(y)); //60
  console.log(Number(x) - Number(y)); //40
}
//parseInt()
// Ye string se integer extract karta hai.
console.log(parseInt("25.75")); // 25
console.log(parseInt("100px")); // 100
console.log(parseInt("Hello")); // NaN
{
  console.log(parseInt("45.99")); //45
  console.log(parseInt("120px")); //120
  console.log(parseInt("10.5kg")); //10
}
// parseInt() string ke starting se integer digits read karta hai aur decimal point ya invalid character aane par ruk jata hai.
{
  console.log(parseInt("99.99")); //99
  console.log(parseInt("25abc")); //25
  console.log(parseInt("abc25")); //NaN
  console.log(parseInt("  50  ")); //50
}

{
  let a = "10.75";
  let b = "20.50";

  console.log(parseInt(a) + parseInt(b)); //30
  console.log(Number(a) + Number(b)); //31.25
  console.log(parseInt(a + b)); //10
}

// Next concept: parseFloat()
// parseFloat() string se decimal number extract karta hai.
console.log(parseFloat("25.75")); // 25.75
console.log(parseFloat("100px")); // 100
console.log(parseFloat("10.5kg")); // 10.5
console.log(parseFloat("Hello")); // NaN
// - parseInt() → Integer extract karta hai.
// - parseFloat() → Decimal bhi preserve karta hai.
console.log(parseFloat("45.99")); //45.99
console.log(parseFloat("120.50px")); //120.50
console.log(parseFloat("10.5kg")); //10.5
console.log(parseFloat("abc25.5")); //NaN
{
  let a = "15.75";
  let b = "20.25";

  console.log(parseInt(a) + parseFloat(b)); //35.25
  console.log(parseFloat(a) + parseInt(b)); //35.75
  console.log(Number(a + b)); //15.7520.25 Number("15.7520.25") → NaN, kyunki complete string valid number nahi hai.
  console.log(parseFloat(a + b)); //15.752
}
{
  let x = "100.85px";

  console.log(Number(x)); //NaN
  console.log(parseInt(x)); //100
  console.log(parseFloat(x)); //100.85
  console.log(typeof parseFloat(x)); //number
}
//revison test
{
  let a = "50.75";
  let b = "20";

  console.log(Number(a) + Number(b)); //70.75
  console.log(parseInt(a) + parseInt(b)); //70
  console.log(parseFloat(a) + parseInt(b)); //70.75
}
{
  let x = "25px";
  let y = "10.5";

  console.log(Number(x)); //NaN
  console.log(parseInt(x) + Number(y)); //35.5
  console.log(parseFloat(x) + parseFloat(y)); //35.5
  console.log(typeof (x - y)); //Number
  //   Important: x - y ka actual result NaN hai, lekin typeof NaN returns "number".
}
{
  let a = "10";
  let b = 5;

  console.log(a + b); //105
  console.log(a - b); //5
  console.log(a * b); //50
  console.log(a / b); //2
  console.log(a % b); //0
}
{
  let x = "Hello";
  let y = "10";

  console.log(Number(x) + Number(y)); //NaN
  console.log(parseInt(y) / 0); //infinity
  console.log(typeof (x * 2)); //NaN-->Number
  console.log(Number("") + Number("5")); //5
  console.log(Number.isNaN(Number(x))); //true
  //   - NaN = Invalid number result.
  // - Number.isNaN() = Check karta hai ki value NaN hai ya nahi.
  // - Answer hamesha Boolean hota hai: true ya false.
}
{
  let a = Number("Qamar");
  let b = 50;

  console.log(Number.isNaN(a)); //true
  console.log(Number.isNaN(b)); //false
}
{
  console.log(Number.isNaN("Hello")); //true
  console.log(Number.isNaN(NaN)); //True
}
{
  console.log(Number.isNaN("100")); //false
  console.log(Number.isNaN(Number("100"))); //false
  console.log(Number.isNaN(Number("abc"))); //True
}
{
  console.log(isNaN("100")); //true
  console.log(Number.isNaN("100")); //false
  console.log(isNaN("Hello")); //True
  console.log(Number.isNaN("Hello")); //false
}
// Normal isNaN() pehle String ko Number mein convert karta hai.

// "100" → 100

// 100 ek valid number hai, isliye output false
/*
Function            kya karta hai?
isNaN()	            Pehle value ko Number mein convert karta hai
Number.isNaN()	    Bina conversion ke actual NaN check karta hai
*/
{
  console.log(isNaN("50px")); //true
  console.log(Number.isNaN(Number("50px"))); //true
  console.log(isNaN("50")); //false
}
{
  console.log(isNaN("")); //false
  console.log(Number.isNaN("")); //false
  console.log(Number.isNaN(Number(""))); //false
}
{
  console.log(isNaN(null)); //false
  console.log(Number.isNaN(null)); //false
  console.log(Number(null)); //0
  /*
  1. isNaN(null) → false
   Global isNaN() pehle null ko number mein convert karta hai. Number(null) → 0, aur 0 NaN nahi hai.
2. Number.isNaN(null) → false
   Ye conversion nahi karta. null, NaN nahi hai.
3. Number(null) → 0
   Bilkul correct!
  */
}
{
  console.log(isNaN(undefined)); //true
  console.log(Number.isNaN(undefined)); //false
  console.log(Number(undefined)); //0
  /*
  1. isNaN(undefined) → true
   undefined ko number mein convert karne par NaN milta hai.
2. Number.isNaN(undefined) → false
   Ye direct undefined ko check karta hai. undefined, NaN nahi hai.
3. Number(undefined) → NaN
   undefined ka numeric conversion NaN hota hai.
  */
}
{
  console.log(isNaN(null));
  console.log(isNaN(undefined));
  console.log(Number.isNaN(Number(undefined)));
}
{
  let a = "20.5";
  let b = "10px";

  console.log(parseInt(a) + parseFloat(b)); //30
  console.log(Number(a) + Number(b)); //30.5
  console.log(parseFloat(a + b)); //20.5
  console.log(typeof (a - b)); //number
  console.log(Number.isNaN(a - b)); //true
}
{
  let a = "15.75px";
  let b = "5.25";

  console.log(parseInt(a) + parseFloat(b)); //15+5.25=20.25
  console.log(parseFloat(a) - Number(b)); //15.75-5.25=10.5
  console.log(Number(a) + parseInt(b)); //NaN
}
{
  let a = "25";
let b = "";

console.log(a + b);//"25" + "" → "25"
console.log(Number(a) + Number(b));//25+0=25
console.log(parseInt(b));//NaN
console.log(isNaN(b));//false
console.log(Number.isNaN(Number(b)));//false
}