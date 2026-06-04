import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { toast } from "react-hot-toast";
import axiosInstance from "../../Helpers/axiosInstance";
import { ENDPOINTS } from "../../Constants/endpoints";

const initialState = {};

export const submitContactForm = createAsyncThunk("/contact/submit", async (data) => {
    const toastId = toast.loading("Submitting your message...");
    try {
        const response = await axiosInstance.post(ENDPOINTS.CONTACT, data);
        toast.success(response?.data?.message || "Message sent successfully", { id: toastId });
        return response.data;
    } catch (error) {
        const errorMsg = error?.response?.data?.message || "Failed to send message";
        toast.error(errorMsg, { id: toastId });
        throw error;
    }
});

const contactSlice = createSlice({
    name: "contact",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        // We don't really need to store contact state for now, 
        // but extraReducers are here for consistency.
    }
});

export default contactSlice.reducer;
