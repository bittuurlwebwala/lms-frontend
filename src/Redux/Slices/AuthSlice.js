import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { toast } from "react-hot-toast";

import axiosInstance from "../../Helpers/axiosInstance";
import { ENDPOINTS } from "../../Constants/endpoints";
const initialState = {
    isLoggedIn: localStorage.getItem('isLoggedIn') || false,
    role: localStorage.getItem('role') || "",
    data: (() => {
        try {
            const dataStr = localStorage.getItem('data');
            return (dataStr && dataStr !== "undefined") ? JSON.parse(dataStr) : {};
        } catch (e) {
            return {};
        }
    })()
};

export const createAccount = createAsyncThunk("/auth/signup", async (data) => {
    const toastId = toast.loading("Wait! creating your account");
    try {
        const res = await axiosInstance.post(ENDPOINTS.AUTH.REGISTER, data);

        console.log("create account res", res);
        toast.success(res?.data?.message || "Account created successfully", { id: toastId });
        return res.data;
    } catch (error) {
        if (!error?.response) {
            toast.error("Network Error: Backend is down or CORS issue", { id: toastId });
            return;
        }
        const errorMsg = error?.response?.data?.message || error?.response?.data?.error || error?.response?.data || "Failed to create account";
        toast.error(typeof errorMsg === 'string' ? errorMsg : "Bad Request: Check console for data", { id: toastId });
        return error?.response?.data;
    }
})

export const login = createAsyncThunk("/auth/login", async (data) => {
    const toastId = toast.loading("Wait! authentication in progress...");
    try {
        const res = await axiosInstance.post(ENDPOINTS.AUTH.LOGIN, data);
        toast.success(res?.data?.message || "Logged in successfully", { id: toastId });
        console.log("login  res", res);
        return res.data;
    } catch (error) {
        const errorMsg = error?.response?.data?.message || error?.response?.data?.error || error?.response?.data || "Failed to log in";
        toast.error(typeof errorMsg === 'string' ? errorMsg : "Bad Request: Check console for data", { id: toastId });
        return error?.response?.data;
    }
});

export const logout = createAsyncThunk("/auth/logout", async () => {
    const toastId = toast.loading("Wait! logout in progress...");
    try {
        const res = await axiosInstance.post(ENDPOINTS.AUTH.LOGOUT);
        toast.success(res?.data?.message || "Logged out successfully", { id: toastId });
        return res.data;
    } catch (error) {
        toast.error(error?.response?.data?.message || "Failed to log out", { id: toastId });
        return error?.response?.data;
    }
});

export const updateProfile = createAsyncThunk("/user/update/profile", async (data) => {
    const toastId = toast.loading("Wait! profile update in progress...");
    try {
        const res = await axiosInstance.put(ENDPOINTS.AUTH.UPDATE_PROFILE, data);
        toast.success(res?.data?.message || "Profile updated successfully", { id: toastId });
        console.log("update profile res", res);
        return res.data;
    } catch (error) {
        toast.error(error?.response?.data?.message || "Failed to update profile", { id: toastId });
        return error?.response?.data;
    }
})

export const getUserData = createAsyncThunk("/user/details", async () => {
    try {
        const res = axiosInstance.get(ENDPOINTS.AUTH.GET_USER_DATA);
        return (await res).data;
    } catch (error) {
        toast.error(error.message);
    }
})


const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(login.fulfilled, (state, action) => {
                const user = action?.payload?.user || action?.payload?.data;
                console.log("user", user);
                if (!user) return;
                localStorage.setItem("data", JSON.stringify(user));
                localStorage.setItem("isLoggedIn", true);
                localStorage.setItem("role", user?.role);
                state.isLoggedIn = true;
                state.data = user;
                state.role = user?.role;
            })
            .addCase(logout.fulfilled, (state) => {
                localStorage.clear();
                state.data = {};
                state.isLoggedIn = false;
                state.role = "";
            })
            .addCase(logout.rejected, (state) => {
                localStorage.clear();
                state.data = {};
                state.isLoggedIn = false;
                state.role = "";
            })
            .addCase(getUserData.fulfilled, (state, action) => {
                const user = action?.payload?.user || action?.payload?.data;
                if (!user) return;

                // Keep the existing token if getUserData doesn't return one
                try {
                    const existingDataStr = localStorage.getItem("data");
                    if (existingDataStr && existingDataStr !== "undefined") {
                        const existingData = JSON.parse(existingDataStr);
                        if (existingData && existingData.token && !user.token) {
                            user.token = existingData.token;
                        }
                    }
                } catch (e) { }

                localStorage.setItem("data", JSON.stringify(user));
                localStorage.setItem("isLoggedIn", true);
                localStorage.setItem("role", user?.role);
                state.isLoggedIn = true;
                state.data = user;
                state.role = user?.role;
            });
    }
});

export default authSlice.reducer;