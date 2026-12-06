{
  let username = "   QAMAR Shabir   ";

  let result = username.trim().toLowerCase(); //qamar shabir

  console.log(result); //qamar shabir
  console.log(username); //   QAMAR Shabir
}

{
  //     Question 2 – Practical
  // Is code ka output batao:

  let email = "qamar@gmail.com";

  console.log(email.includes("gmail")); //true
  console.log(email.startsWith("Q")); //false
  console.log(email.endsWith(".com")); //true
  console.log(email.slice(6, 11)); //gmail
}

{
  // Question 3 – Tricky
  let text = "JavaScript JavaScript";
  console.log(text.replace("JavaScript", "React")); //React JavaScript
  console.log(text.split(" ")); //['JavaScript', 'JavaScript']
  console.log(text.charAt(10)); // empty String
  console.log(text.length); //20
}

{
  // Question 4 – Practical Coding
  let fullName = "   qamar shabir   ";
  let result = fullName.trim().toUpperCase();
  console.log(fullName);
  console.log(result);
}
{
  // What is the difference between == and === in JavaScript?
  console.log("10" == 10); //is mai sirf value check hoti type nhi
  console.log("10" === 10);//ismai type + value strict check hoti hai
}
