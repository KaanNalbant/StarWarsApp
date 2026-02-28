const BASE_URL = 'https://swapi.dev/api';

export const fetchStarships = async (page = 1, searchQuery = '') => {
  let url = `${BASE_URL}/starships/?page=${page}`;
  if (searchQuery) {
    url = `${BASE_URL}/starships/?search=${searchQuery}`;
  }
  
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch starships');
  }
  return response.json();
};

export const fetchStarshipDetails = async (id) => {
  const response = await fetch(`${BASE_URL}/starships/${id}/`);
  if (!response.ok) {
    throw new Error('Failed to fetch starship details');
  }
  return response.json();
};
