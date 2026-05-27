import axios from "axios";

export const axiosInstance = axios.create({
    baseURL:"http://localhost:10301/api",
    withCredentials: true,
});