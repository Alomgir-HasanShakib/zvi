import axios from 'axios';  // To load environment variables from a .env file

const sendRequest = axios.create();
// Request interceptor for authorization
sendRequest.interceptors.request.use((config) => {
  if (config.url?.includes('https://api-smartflo.tatateleservices.com/v1/')) {
    config.headers = {
      ...config.headers,
      Authorization: `${process.env.SMARTFLO_API_KEY}`,
    };
  }
  return config;
});

export default sendRequest;