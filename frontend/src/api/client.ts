import axios, { AxiosError } from 'axios';
import type { AxiosRequestConfig } from 'axios';

export const http = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

http.interceptors.response.use(
    (response) => response,
    (error) => {
        if (!error.response) {
            return Promise.reject(new AxiosError('Cannot connect to server.'));
        }

        error.message =
            error.response.data?.error?.message || error.response.data?.message || error.message;

        return Promise.reject(error);
    },
);

export const api = async <T>(config: AxiosRequestConfig): Promise<T> => {
    const res = await http(config);
    return res.data;
};
