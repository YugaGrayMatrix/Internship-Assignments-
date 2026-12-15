
// var checkEvenOdd = new Promise(
//   (resolve, reject) => {
//     console.log("Promise is created");
//     let num = 9;
//     setTimeout(() => {
//       if (num % 2 == 0) {
//         resolve("Even Number");
//       } else {
//         reject("Odd Number");
//       }
//     }, 2000);
// })

// checkEvenOdd.then((data) => {
//   console.log("Promise resolved with data:", data);
// }).catch((err) => {
//   console.error("Promise rejected with error:", err);
// });

const credentials = ["yug_dev", "secretPassword123"];
const storedPassword = "secretPassword12";

const checkLogin = new Promise((resolve, reject) => {
  console.log("Promise is created");
  const [userName, password] = credentials;

  setTimeout(() => {
    if (password === storedPassword) {
      resolve(`Logged in successfully, welcome back ${userName}!!`);
    } else if(password !== storedPassword) {
      reject(new Error("Authentication Error: Invalid password or username"));
    } else {
      reject(new Error("400 Bad Request"))
    }
  }, 2000);
});

checkLogin
  .then((data) => {
    console.log("Promise resolved with data:", data);
  })
  .catch((err) => {
    console.error("Promise rejected with error:", err.message);
  });