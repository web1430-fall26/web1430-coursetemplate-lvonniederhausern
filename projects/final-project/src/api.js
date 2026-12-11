// api retrieves data from api
export async function fetchData(query) {
  //Open Library Search API — https://openlibrary.org/search.json
  const response = await fetch(`https://openlibrary.org/search.json?title=${encodeURIComponent(query)}&limit=20&fields=title,author_name,first_publish_year,edition_count,language,ebook_access`);       
  if (!response.ok) {
    if (response.status === 503){
      throw new Error("Open Library is temporarily busy. Please wait and try again later. ERROR: " + response.status);
    }
    throw new Error(`Request failed: ${response.status}`);
  }
  return await response.json();

  //  try {
  //   const response = await fetch(
  //     `https://openlibrary.org/search.json?title=${encodeURIComponent(query)}&limit=20&fields=title,author_name,first_publish_year,edition_count,language,ebook_access`
  //   );

  //   if (!response.ok) {
  //     if (response.status === 503){
  //       throw new Error("Open Library is temporarily busy. Please wait and try again later.");
  //     }
  //     throw new Error(`Request failed: ${response.status}`);
  //   }

  //   // Parses and returns the JSON
  //   const data = await response.json();
  //   return data;
  // } catch (error) {
  //   console.error("Error fetching book data:", error);
  //   return null; 

  // } finally {
  //   // Runs regardless of whether the fetch succeeded or failed
  //   console.log("Book data fetch attempt finished.");
  // }
}

export async function fetchAuthorData(query) {
  //const response = await fetch(`https://openlibrary.org/search.json?title=${encodeURIComponent(query)}&limit=20&fields=title,author_name,first_publish_year,edition_count,language,ebook_access`); 
  const response = await fetch(`https://openlibrary.org/search.json?author=${encodeURIComponent(query)}&limit=12`); // change the URL    
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return await response.json();
  //  try {
  //   // Open Library Search API — https://openlibrary.org/search.json
  //   const response = await fetch(`https://openlibrary.org/search.json?author=${encodeURIComponent(query)}&limit=12`);

  //   if (!response.ok) {
  //     throw new Error(`Request failed: ${response.status}`);
  //   }

  //   // Parses and returns the JSON
  //   const data = await response.json();
  //   return data;

  // } catch (error) {
  //   console.error("Error fetching author data:", error);
  //   // Optional: rethrow the error if the calling function also needs to know it failed
  //   // throw error; 
  //   return null; 

  // } finally {
  //   // Runs regardless of whether the fetch succeeded or failed
  //   console.log("Author data fetch attempt finished.");
  // }
}
