// api retrieves data from api
export async function fetchData(query) {
  //Open Library Search API — https://openlibrary.org/search.json
  const response = await fetch(`https://openlibrary.org/search.json?title=${encodeURIComponent(query)}&limit=20&fields=title,author_name,first_publish_year,edition_count,language,ebook_access`); 
  //const response = await fetch(`https://openlibrary.org/search.json?author=${encodeURIComponent(query)}&limit=12`); // change the URL 
      
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
// Parses and returns the JSON
  //console.log("allData response:", allData);
  return await response.json();
}

export async function fetchAuthorData(query) {
  //const response = await fetch(`https://openlibrary.org/search.json?title=${encodeURIComponent(query)}&limit=20&fields=title,author_name,first_publish_year,edition_count,language,ebook_access`); 
  const response = await fetch(`https://openlibrary.org/search.json?author=${encodeURIComponent(query)}&limit=12`); // change the URL 
      
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
// Parses and returns the JSON
  //console.log("allData response:", response);
  return await response.json();
}
