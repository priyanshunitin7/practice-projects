const accountId = 14453
let accountEmail = "nraj78@gmail.com"
var accPassword = '12345'
accountCity = "jaipur"
let accountState; //do not assign value and you will get undefined data//

//accountId = 2 //not allowed

console.log(accountId);

accountEmail = "nja@gmail.com"
accPassword = '556754'
accountCity = "bengaluru" 

console.table([accountId,accountEmail,accountState,accPassword,accountCity]) //it will print all data in tabular form

/*
prefer not to use var bcz of issue in
block scope and functional scope
*/
