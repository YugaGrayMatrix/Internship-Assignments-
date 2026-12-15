// async function fetchData(input, ms) {
//     console.log("Loading...");
//     try {
//         await new Promise((resolve) => {
//             console.log("searching for", input)
//             setTimeout(resolve, ms)
//         });
//         const user = await fetch(`https://api.github.com/users/${input}`, 
//             {signal: AbortSignal.timeout(2000)}
//         );

//         if (!user.ok) {
//             throw new Error("request timeout pls retry after")
//         }

//         const data = await user.json();
//         return data;    
//     } catch (error) {
//         if (error.name === "TimeoutError") {
//         console.error("Error:- Request timed out after 2000ms");
//     } else {
//       console.error("Error:-", error.message);
//     }
//     throw error; // Propagates rejection to caller's .catch()}
// }}

// fetchData("Yug1020", 3000)
// .then((res) => {
//     console.log(res)
// })
// .catch((err) => console.log(err.message))


async function fetchData(input, ms) {
  console.log("Loading...");
  try {
    
    const user = await fetch(`https://api.github.com/users/${input}`, {
      signal: AbortSignal.timeout(ms),
    });

    if (!user.ok) {
      throw new Error(`HTTP error! Status: ${user.status}`);
    }

    const data = await user.json();
    return data;
  } catch (error) {
    if (error.name === "TimeoutError") {
      console.error("Error:- Request timed out after "+ms+ " ms");
    } else {
      console.error("Error:-", error.message);
    }
    throw error; // Propagates rejection to caller's .catch()
  }
}

fetchData("Yug1020", 500)
  .then((res) => {
    console.log(res);
  })
  .catch((err) => console.log("Caught outside:", err.message));