// Null kya hota hai?
// null ka matlab hota hai intentionally empty value — yaani hum khud decide karte hain ki variable mein abhi koi value nahi hai.
let user = null;
console.log(null);//null
console.log(typeof null);//object

let phoneNumber =null;
console.log(phoneNumber);

let a;
let b = null;
console.log(a);//undefined
console.log(b);//null


// undefined = value assign nahi hui.
// null = intentionally empty rakha.
 let username=null;
 console.log(username)//null
 console.log(typeof username);//object
 console.log(Boolean(username));//false
 
 {
    let a = null;
let b = 10;

console.log(a + b);//10
console.log(a * b);//0
console.log(a == 0);//false
console.log(a === 0);//false
 }
 /**
 null == undefined → true
null == 0 → false
null == false → false
 */