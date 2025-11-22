import axios from 'axios';
import { toast } from 'sonner';
import { getAuthToken } from './auth';

// Base URL can be set via VITE_API_BASE_URL in a .env file. Fallback to the original URL.
const baseURL = import.meta.env.VITE_API_BASE_URL || 'https://nightly-dms-api.skill-mine.com/dms-v2-srv';

const axiosInstance = axios.create({
    baseURL,
});

// Request interceptor – attach Authorization header if a token exists
axiosInstance.interceptors.request.use(
    (config) => {
        const token = getAuthToken();
        if (token) {
            // @ts-ignore – axios headers type complexity workaround
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);
// Response interceptor – show toast notifications for common error codes
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error?.response?.status;
        const message = error?.response?.data?.message || error.message || 'Something went wrong';
        if (status === 401) {
            toast.error('Session expired. Please log in again.');
        } else if (status === 403) {
            toast.error('You do not have permission to perform this action.');
        } else if (status === 500) {
            toast.error('Server error. Please try again later.');
        } else {
            toast.error(message);
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;
