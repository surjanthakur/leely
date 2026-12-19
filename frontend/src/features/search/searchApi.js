import { toast } from 'react-toastify';
import { ApiClient } from '../../api/apiClient.js';

const SearchApi = async (payload) => {
  console.log('calling apiclient with search api to /search');
  const response = await ApiClient.post('/search', payload);

  const data = response.data;

  //response validation.
  if (!data || !Array.isArray(data)) {
    toast.error('unexcepted response from server try again');
  } else {
    return data;
  }
};

export default SearchApi;
