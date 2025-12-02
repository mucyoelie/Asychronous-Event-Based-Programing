
async function downloadURLs(urls) {
  try {
    
    const fetchPromises = urls.map(url => fetch(url));

    const responses = await Promise.all(fetchPromises);

    const data = await Promise.all(responses.map(res => res.json()));

    return data; 
  } catch (error) {
    console.error("Error downloading URLs:", error);
    throw error; 
  }
}

const urls = [
  'https://jsonplaceholder.typicode.com/posts/1',
  'https://jsonplaceholder.typicode.com/posts/2',
  'https://jsonplaceholder.typicode.com/posts/3'
];

downloadURLs(urls)
  .then(data => {
    console.log("Downloaded data:", data);
  })
  .catch(err => {
    console.error("Failed to download:", err);
  });