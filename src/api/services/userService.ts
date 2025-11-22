import axiosInstance from '../axiosInstance';
import { API_ENDPOINTS } from '../endpoints';
import type { UserInfo } from '../../store/slices/userSlice';

export const userService = {
    getUserInfo: async () => {
        const response = await axiosInstance.get<{ data: UserInfo }>(API_ENDPOINTS.USER.INFO);
        return response.data;
    },
};
