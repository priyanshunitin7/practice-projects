// // // function eventFunction(){
// // //     console.log('i have clicked on the document');
// // // }
// // // document.addEventListener('click',eventFunction);

// // // const content=document.querySelector('#wrapper');
// // // content.addEventListener('click',function(event){
// // //     console.log(event);
// // // })

// // //adding 100 paras
// // const t1= performance.now();
// // for(let i=1; i<=100; i++)  {
// //     let newElement = document.createElement('p');
// //     newElement.textContent='this is para' + i;

// //     document.body.appendChild(newElement);
// // }
// // const t2= performance.now();
// // console.log("this took " + (t2-t1) + "ms");

// // //optimising a bit

// // const t3= performance.now();
// // let myDiv = document.createElement('div');

// // for(let i=1; i<=100; i++) {
// //     let element = document.createElement('p');
// //     element.textContent = 'this is para' + i;
// //     myDiv.appendChild(element);
// // }
// // document.body.appendChild(myDiv)
// // const t4= performance.now();
// // console.log("this took " + (t4-t3) + "ms");

// // let meraPromise1 = new Promise(function(resolve, reject){
// //     setTimeout(function() {
// //         console.log('i am inside promise 1');
// //     },5000);
// // }); 

// // let meraPromise2 = new Promise(function(resolve, reject){
// //     setTimeout(function() {
// //         console.log('i am inside promise 2');
// //     },2000);
// // }); 

// // console.log('pehla');

// // setTimeout(function(){
// //     console.log('third');
// // })
// // function sync() {
// //     console.log('second');
// // }
// // sync();
// // console.log('first');

// //create a proomise
// let meraPromise = new Promise(function(resolve,reject){
//     setTimeout(function(){
//         console.log('ae gaari start kar');
//     },3000);
//     //resolve(8008);
//     reject(new error('fat ke flower ho gyis'));
// });

// meraPromise.then((value)=> {console.log(value)});
// meraPromise.catch((value)=> {console.log("ee la bavasir bana diye ho be")});

// // let meraPromise1 = new Promise(function (resolve,reject){
// //     setTimeout(function(){
// //         console.log('kaa kiye spe office me koot diye');
// //     },5000);
// // });

// console.log('chaabhi kaha hai');

//concept of then and catch//
// let waaada1 = new Promise(function(resolve,reject){
//     setTimeout(()=>{
//         console.log('hazraat hazraat hazraat');
//     },3000);
//     resolve(true);
// })

// let output = waaada1.then(()=>{
//     let waaada2 = new Promise(function(resolve,reject){
//         resolve("kab khoon khaulega re tera");
//     })
//     return waaada2;
// })

// output.then((value)=>console.log(value));
// console.log('bhadwa saala randibaaj');

// async function abcd(){
//     return("kya hua tera ");
// }

// async function utility(){

//     let delhiMausam = new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             resolve("Delhi me bohot thand hai");
//         },5000);
//     });
//     let hydMausam = new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             resolve("hyderabad is cool");
//         },10000);
//     });
//     let dM = delhiMausam;
//     let hM = hydMausam;
//     return[dM,hM];

// }
async function helper() {
let options = {
    method: 'POST',
    body: JSON.stringify({
      title: 'nitin raj',
      body: 'little fatty little muscles',
      weight:90,
      userId: 1,
    }),
    headers: {
      'Content-type': 'application/json; charset=UTF-8',
    },
};

let content = await fetch('https://jsonplaceholder.typicode.com/posts',options);
let response = content.json();
return response;
}

async function utility(){
    let ans = await helper();
    console.log(ans);
}

utility();