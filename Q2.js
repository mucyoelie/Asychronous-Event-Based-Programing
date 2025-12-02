//Write a javascript function that displays a number every two seconds and stops displaying after 5 seconds
const displayNumbers = () => {
    let count = 0;
    let intervalID = setInterval(() => {
        count++;
        console.log(count);
    },2000);
    setTimeout(()=> {
        clearInterval(intervalID);
        console.log("Stop!");


    },5000)
}
displayNumbers();
//second ways
const showNumbers = () => {
    let count = 0;
    const show = () => {
        count++;
        console.log(count);
    }
    show();
    setTimeout(show,2000);
    setTimeout(() => {
        console.log("Stop!")
    },5000);
}
showNumbers();
