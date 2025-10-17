//singleton

//object literals

const mySym = Symbol("key1")

const JsUser = {

    name: "nitin",
    age: 19,
    location: "horalpatti",
    [mySym]: "mykey1",
}
JsUser.email = "nitin@chatgpt.com"
Object.freeze(JsUser)
console.log(JsUser);

// console.log(JsUser.age);
console.log(JsUser["location"]); //good practice
console.log(typeof JsUser[mySym]);

JsUser.greetingTwo = function(){
    console.log(`hello js uer, ${this.name}`);
    
}
console.log(JsUser.greetingTwo());


