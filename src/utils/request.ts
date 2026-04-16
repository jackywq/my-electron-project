import axios, { AxiosError } from "axios";

const requestClient = axios.create({
  baseURL: "http://localhost:3000/api",
  timeout: 10000
});

requestClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    return Promise.reject(error);
  }
);

export default requestClient;
