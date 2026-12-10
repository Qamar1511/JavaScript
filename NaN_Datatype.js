// NaN ka full form hai Not a Number.
// Jab JavaScript kisi mathematical operation ko valid number mein convert nahi kar pata, toh result NaN aa sakta hai.
let result = "Hello" - 10;
console.log(result); //NaN
// Kyunki JavaScript "Hello" ko number mein convert nahi kar sakta.
console.log("Qamar" * 5); // NaN
console.log("Hello" - 2); // NaN
console.log(10 / "abc"); // NaN
//exception
console.log("10" - 5); // 5
// Kyunki "10" ko JavaScript number 10 mein convert kar sakta hai.
console.log(typeof NaN); //number
console.log("Hello" + 5); //Hello5
console.log("Hello" - 5); //NaN
console.log("20" - 5); //15
console.log(typeof NaN); //Number
{
  let a = "10";
  let b = "Hello";

  console.log(a * 2); //20
  console.log(b * 2);//NaN
  console.log(a + b);//10Hello
  console.log(a / 0);//Infinity
}
// - NaN → Invalid numeric result.
// - Infinity → Number ki infinite value.
console.log(0 / 0);  // NaN
console.log(10 / 0); // Infinity
console.log(-10 / 0); // -Infinity
{
let x = NaN;

console.log(x == NaN); //false
console.log(x === NaN);//False
console.log(Number.isNaN(x));}//true
{
    let a = 10;
let b = "Hello";

console.log(a / 0);//infinity
console.log(a / "0");//infinity
console.log(b / 0);//NaN
console.log(typeof (b / 0));//number
}