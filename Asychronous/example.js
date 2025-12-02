/*function getID(){

    const result = fetch(`https://jsonplaceholder.typicode.com/posts`);
    return result.then(data => console.log(data));
     
}*/
fetch("https://jsonplaceholder.typicode.com/posts")
.then(response =>{
    return response.json()
})
.then(data=>{
    if(
        data[0].id === 1
    )


console.log(data[0].title);
console.log(data);
})



