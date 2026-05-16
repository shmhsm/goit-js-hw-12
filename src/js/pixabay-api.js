import axios from 'axios';

const API_KEY = '55893053-f41b99238ee3ffa17075fed9a';
const BASE_URL = 'https://pixabay.com/api/';

export async function getImagesByQuery(query, page) {
  const response = await axios.get(BASE_URL, {
    params: {
      key: API_KEY,
      q: query,
      image_type: 'photo',
      orientation: 'horizontal',
      safesearch: true,
      page: page,
      per_page: 15,
    }, 
  });
  
  return response.data;
}