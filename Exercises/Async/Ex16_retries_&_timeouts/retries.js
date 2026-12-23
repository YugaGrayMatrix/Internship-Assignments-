const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchData(input, timeoutMs = 2000) {
  console.log("Loading...");
  try {
    const user = await fetch(`https://api.github.com/users/${input}`, {
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (!user.ok) {
      const error = new Error(`HTTP error! Status: ${user.status}`);
      error.status = user.status;
      throw error;
    }

    const data = await user.json();
    return data;
  } catch (error) {
    if (error.name === "TimeoutError") {
      console.error(`Error:- Request timed out after ${timeoutMs} ms`);
    } else {
      console.error("Error:-", error.message);
    }
    throw error; // Propagates rejection so the retry loop can catch it
  }
}

async function fetchWithRetry(fn, retries = 3, baseDelayMs = 500) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      const isLastAttempt = attempt === retries;
      // Do not retry client errors like 404 Not Found or 401 Unauthorized
      const isNonRetryableStatus =
        error.status >= 400 && error.status < 500 && error.status !== 429;

      if (isLastAttempt || isNonRetryableStatus) {
        throw error;
      }

      const jitter = Math.random() * 150;
      const delay = baseDelayMs * Math.pow(2, attempt - 1) + jitter;
      console.warn(
        `Attempt ${attempt} failed. Retrying in ${Math.round(delay)}ms...`
      );
      await sleep(delay);
    }
  }
}

// Each attempt gets a 500ms timeout; retries up to 3 times with backoff
fetchWithRetry(() => fetchData("Yug1020", 500), 3, 500)
  .then((res) => {
    console.log("Success:", res);
  })
  .catch((err) => {
    console.error("Caught outside:", err.message);
  });
