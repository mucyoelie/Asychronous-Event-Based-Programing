function fetchWithTimeout(url, timeout) {
  return new Promise((resolve, reject) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);

    fetch(url, { signal: controller.signal })
      .then(response => {
        clearTimeout(timer);
        if (!response.ok) {
          reject(new Error(`HTTP error: ${response.status}`));
        }
        return response.json();
      })
      .then(data => resolve(data))
      .catch(error => {
        clearTimeout(timer);
        if (error.name === "AbortError"){
          reject(new Error("Request aborted due to timeout"));
        } else {
          reject(error);
        }
      });
  });
}
fetchWithTimeout("https://jsonplaceholder.typicode.com/users",1000)
  //.then(res => res.json())
  .then(data => console.log("Data:",JSON.stringify(data, null, 2)))
  .catch(err => console.error("Error:", err.message))
