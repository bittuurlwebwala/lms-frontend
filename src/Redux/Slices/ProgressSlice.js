import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { ENDPOINTS } from "../../Constants/endpoints";
import axiosInstance from "../../Helpers/axiosInstance";

const initialState = {
    progressData: {}
};

export const getCourseProgress = createAsyncThunk("/progress/get", async (data) => {
    try {
        const response = axiosInstance.get(`${ENDPOINTS.PROGRESS.GET}?courseId=${data.courseId}&lectureId=${data.lectureId}`);
        return (await response).data;
    } catch(error) {
        console.error("Failed to fetch progress", error);
    }
});

export const updateProgress = createAsyncThunk("/progress/update", async (data) => {
    try {
        const formData = new FormData();
        formData.append("course", data.courseId);
        formData.append("lecture", data.lectureId);
        formData.append("currentPosition", data.currentPosition);
        if (data.isCompleted) {
            formData.append("isCompleted", data.isCompleted);
        }

        const response = axiosInstance.post(ENDPOINTS.PROGRESS.UPDATE, formData);
        return (await response).data;
    } catch(error) {
        console.error("Failed to update progress", error);
    }
});

const progressSlice = createSlice({
    name: "progress",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getCourseProgress.fulfilled, (state, action) => {
            if (action?.payload?.progress) {
                const { lecture, currentPosition, isCompleted } = action.payload.progress;
                state.progressData[lecture] = { currentPosition, isCompleted };
            }
        })
        .addCase(updateProgress.fulfilled, (state, action) => {
            if (action?.payload?.progress) {
                const { lecture, currentPosition, isCompleted } = action.payload.progress;
                state.progressData[lecture] = { currentPosition, isCompleted };
            }
        });
    }
});

export default progressSlice.reducer;
