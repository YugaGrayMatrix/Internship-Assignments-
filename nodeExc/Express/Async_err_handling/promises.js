const divide = async (a, b) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (b == 0) {
                reject(new Error('Division by zero error'));
            } else {
                resolve(a / b);
            }
        }, 2000);
    });
};

// Consuming the promise using then() method
// and handling the rejected promise using
// catch() method
divide(5, 0)
    .then((res) => {
        console.log(`The result of division is ${res}`);
    })
    .catch((err) => {
        console.log(err.message);
    });

// This function is immedietly invoked after
// its execution. In this case we consume the
// promise returned by divide function() using
// async/await and handle the error using
// try/catch block
(async () => {
    try {
        const res = await divide(10, 5);
        console.log(`The result of division is ${res}`);
    } catch (err) {
        console.log(err);
    }
})();