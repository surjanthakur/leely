import { ApiClient } from '../../api/apiClient.js';

const SearchApi = async (payload) => {
  const response = await ApiClient.post('/search', payload);
  const data = response.data;

  if (!data || !Array.isArray(data)) {
    throw new Error('Unexpected response from the server. Try again.');
  }

  return data;
};

export default SearchApi;
