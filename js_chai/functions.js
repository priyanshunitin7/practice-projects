// console.log("H");
// console.log("i");
// console.log("t");
// console.log("e");
// console.log("s");
// console.log("H");


//function callName(){
// console.log("H");
// console.log("i");
// console.log("t");
// console.log("e");
// console.log("s");
// console.log("H");

//console.log("pillu");

//}

//callName()

// function addTwonumbers(number1,number2){
//     console.log(number1*number2);
    
// }

// const Result = addTwonumbers(3,19)
// console.log("Result: ",Result); //it will not give you result printed


function addTwonumbers(number1,number2){
    //two ways
    //first
    //let result = number1 + number2
    //return result

    //second way
    return number1 + number2
    
}

const result = addTwonumbers(3,19)
//console.log("Result: ",result); 

function userLoggedin(username){
    if(username=== undefined){
        console.log("please enter a username");
        return

    }
    return `${username} just logged in`
}

//console.log(userLoggedin())

function calculateCartprice(val1,val2,...num1){
    return num1
}

console.log(calculateCartprice(200,400,600,2000));

