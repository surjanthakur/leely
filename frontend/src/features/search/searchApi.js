import ApiClient from '../../api/apiClient.js';
import { ApiErrorClass } from '../../api/apiError.js';

const SearchApi = async (payload, { signal } = {}) => {
  console.log('calling apiclient with search api to /search');
  const response = await ApiClient.post('/search', payload, { signal });

  const data = response.data;

  //response validation.
  if (!data || !Array.isArray(data?.resources)) {
    throw new ApiErrorClass({
      message: 'The server returned an unexpected response.',
      status: 502,
    });
  }
  console.log('returning response from fastapi server.');
  return data;
};

export default SearchApi;
