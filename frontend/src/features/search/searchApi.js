import { ApiClient } from '../../api/apiClient.js';
import { ApiErrorClass } from '../../api/apiError.js';

const SearchApi = async (payload) => {
  console.log('calling apiclient with search api to /search');
  const response = await ApiClient.post('/search', payload);

  const data = response.data;

  //response validation.
  if (!data || !Array.isArray(data)) {
    throw new ApiErrorClass({
      message: 'The server returned an unexpected response.',
      status: 502,
    });
  }
  return data;
};

export default SearchApi;
