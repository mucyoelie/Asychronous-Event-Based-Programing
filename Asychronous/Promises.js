//then() method in Promies
let MyPromise = new Promise(function(resolve,reject){
    resolve("Promise Resolved")
})
MyPromise.then(function successValue(result){
    console.log(result);
})
.then(function successValue1(){
    console.log("You can call multiple this way.")
})
//catch() method in Promises
let countValue  = new Promise(function(resolve,reject){
    reject("The promise rejected");
})
.then(function SuccessValue(solution){
    console.log(solution);
})
.catch(function ErrorValue(solution){
    console.log(solution);
});
