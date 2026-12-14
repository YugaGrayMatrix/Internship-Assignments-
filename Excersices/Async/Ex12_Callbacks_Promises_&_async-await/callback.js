function num(n, callback) {
    return callback(n);
}

const double = (n) => n * 2;

console.log(num(5, double));

const cart = [shoes, "T-shirt", "Jeans"];

createOrder(cart, (orderId) => {
    proceedToPayment(orderId, function(paymentStatus){
        updateWallet(paymentStatus, function(newBalance){
            //rest of the code
            return newBalance;
        });
    });
});
