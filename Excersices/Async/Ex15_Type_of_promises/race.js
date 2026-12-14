var A = new Promise( resolve => 
    {
        setTimeout(() => {
            resolve("Promise A resolved");
        }, 3000);
    }
)

var B = new Promise( resolve => 
    {
        setTimeout(() => {
            resolve("Promise B resolved");
        }, 1000);
    }
)

Promise.race([A, B]).then((result) => {
    console.log(result);
}).catch((error) => {
    console.log(error.message);
})