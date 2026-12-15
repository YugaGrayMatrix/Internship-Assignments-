var checkAllSettled = Promise.allSettled([
    Promise.resolve("Promise 1 resolved"),
    Promise.reject(new Error("Promise 2 rejected")),
    Promise.resolve("Promise 3 resolved"),
])

checkAllSettled
.then((results) => { 
    results.forEach((result) => 
        {if (result.status === "rejected") 
            { 
                console.log(result.reason.message); 
            } 
         else{
            console.log(result.value);
         }
        }) 
    })
.catch((error) => { console.log(error.message); })