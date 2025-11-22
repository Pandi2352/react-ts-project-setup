import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { userService } from '../../api/services/userService';

// Define types based on the provided JSON response
export interface UserName {
    familyName: string;
    givenName: string;
    _id: string;
    id: string;
}

export interface UserEmail {
    value: string;
    type: string;
    primary: boolean;
    _id: string;
    id: string;
}

export interface UserPhoneNumber {
    type: string;
    value: string;
    _id: string;
    id: string;
}

export interface UserInfo {
    _id: string;
    id: string;
    userName: string;
    email_verified: boolean;
    mobile_no_verified: boolean;
    status: string;
    is_first_login: boolean;
    onboarding_method: string;
    phoneNumbers: UserPhoneNumber[];
    emails: UserEmail[];
    name: UserName;
    profile_image: string;
    last_login: string;
    createdAt: string;
    updatedAt: string;
}

interface UserState {
    userInfo: UserInfo | null;
    loading: boolean;
    error: string | null;
}

const initialState: UserState = {
    userInfo: null,
    loading: false,
    error: null,
};

// Async thunk to fetch user info
export const fetchUserInfo = createAsyncThunk(
    'user/fetchUserInfo',
    async (_, { rejectWithValue }) => {
        try {
            const data = await userService.getUserInfo();
            // The service now returns response.data which contains { data: ... } structure
            // But wait, the service returns response.data. 
            // Let's check the service implementation: 
            // return response.data; -> this is the whole body: { success: true, code: 200, data: { ... } }
            // So we need to return data.data
            // Actually, let's adjust the service to return the data directly or handle it here.
            // The previous implementation returned response.data.data.
            // Let's stick to the previous logic but use the service.
            // If userService returns response.data (the body), then we need data.data.
            return (data as any).data;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to fetch user info');
        }
    }
);

export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        clearUser: (state) => {
            state.userInfo = null;
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchUserInfo.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchUserInfo.fulfilled, (state, action: PayloadAction<UserInfo>) => {
                state.loading = false;
                state.userInfo = action.payload;
            })
            .addCase(fetchUserInfo.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    },
});

export const { clearUser } = userSlice.actions;
export default userSlice.reducer;
