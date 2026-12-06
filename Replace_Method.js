//replace() method in a string is used to change the word , character or text to another word , character or text in a string.
//Syntax
// String.replace(oldvalue,Newvalue);

//oldValue--> jis se replace karna hai
//newValue--> jo naya text lagana hai

{
    let message = "Hello Qamar"
    let newMessage= message.replace("Qamar","shabir")
    console.log(newMessage);//
    
}

{
    let sentence = "I love Java. Java is powerful.";
    let newSentence = sentence.replace("Java", "JavaScript")
    console.log(sentence);
    
    console.log(newSentence);
    
}
{
    let text = "Java Java Java";
console.log(text.replace("Java", "Python"));//python java java--> because replace only replace first matching occurance
}

{
let text = "hello HELLO Hello";

console.log(text.replace("hello", "Hi"));//hi HELLO Hello
console.log(text.replace("HELLO", "Welcome"));//hello Welcome Hello
console.log(text.replace("World", "JavaScript"));//hello HELLO Hello
}