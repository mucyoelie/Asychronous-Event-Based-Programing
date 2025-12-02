const greet = () => {
    console.log('Hello world');
    
}
setTimeout(greet,3000);
console.log('We are waiting message!');
//second example
const great = () => {
    console.log("Hello World!");
}
let setInterval = setTimeout(great,3000)
console.log(`ID is:${setInterval}`);
//display timme
const currentTime = () => {
    let time = new Date();
    let nowTime = time.toLocaleString();
    console.log(nowTime);
    setTimeout(currentTime,3000)
}
currentTime();
