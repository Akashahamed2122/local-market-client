import axios from "axios";

const axiosInstance = axios.create({
  baseURL: 'http://localhost:5000',
  withCredentials: true, // optional, যদি credentials লাগে
});

const UseAxios = () => {
  return axiosInstance;
};

export default UseAxios;
