const divide = (a, b, callBack) => {
    setTimeout(() => {
        if (b === 0){
            return console.log("can't divide by zero")
        }
        else{
            return console.log("output =", a / b)
        }
    }, 2000)
}

divide(10, 5, (err, res) => {
    if (err){
        console.log(err.message)
    }
    else{
        console.log(`The result of division of a/b is`, res)
    }
})


divide(10, 0, (err, res) => {
    if (err){
        console.log(err.message)
    }
    else{
        console.log(`The result of division of a/b is`, res)
    }
})