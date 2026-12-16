Promise.any([Promise.reject(1), Promise.reject(0), Promise.reject(2)])
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error);
  });
