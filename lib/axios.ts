import axiosLib, { type AxiosInstance, type InternalAxiosRequestConfig, type AxiosError } from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

// Create a singleton axios instance - ES modules ensure only one instance is created
const axios: AxiosInstance = axiosLib.create({
    baseURL: API_BASE_URL,
});

export default axios;