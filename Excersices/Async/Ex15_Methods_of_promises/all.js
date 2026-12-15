

var checkAll = Promise.all(
    [
        Promise.resolve("Promise 1 resolved"),
        Promise.resolve("Promise 2 resolved"),
        // Promise.reject(new Error("Promise 3 rejected"))
    ]
)

checkAll.then((results) => {
    console.log(results);
}).catch((error) => {
    console.log(error.message);
})