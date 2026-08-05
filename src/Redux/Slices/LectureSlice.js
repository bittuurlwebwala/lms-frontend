import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import toast from "react-hot-toast";

import axiosInstance from "../../Helpers/axiosInstance";
import { ENDPOINTS } from "../../Constants/endpoints";

const initialState = {
    lectures: []
}


export const getCourseLectures = createAsyncThunk("/course/lecture/get", async (cid) => {
    try {
        const response = axiosInstance.get(`${ENDPOINTS.LECTURE.GET_ALL}?courseId=${cid}`);
        toast.promise(response, {
            loading: "Fetching course lectures",
            success: "Lectures fetched successfully",
            error: "Failed to load the lectures"
        });
        return (await response).data;
    } catch (error) {
        toast.error(error?.response?.data?.message);
    }
});

export const addCourseLecture = createAsyncThunk("/course/lecture/add", async (data) => {
    try {
        const response = axiosInstance.post(ENDPOINTS.LECTURE.CREATE, {
            title: data.title,
            description: data.description,
            videoUrl: data.videoUrl,
            course: data.id,       // backend schema field name
            courseId: data.id,     // alternate field name some backends use
            isFreePreview: data.isFreePreview || false,
        });
        toast.promise(response, {
            loading: "Adding lecture...",
            success: "Lecture added successfully",
            error: "Failed to add lecture"
        });
        return (await response).data;
    } catch (error) {
        toast.error(error?.response?.data?.message);
    }
});


export const deleteCourseLecture = createAsyncThunk("/course/lecture/delete", async (data) => {
    try {

        const response = axiosInstance.delete(`${ENDPOINTS.LECTURE.DELETE}/${data.lectureId}`);
        toast.promise(response, {
            loading: "deleting course lecture",
            success: "Lecture deleted successfully",
            error: "Failed to delete the lectures"
        });
        return (await response).data;
    } catch (error) {
        toast.error(error?.response?.data?.message);
    }
});


const lectureSlice = createSlice({
    name: "lecture",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getCourseLectures.fulfilled, (state, action) => {
            state.lectures = action?.payload?.data || action?.payload?.lectures || [];
        })
            .addCase(addCourseLecture.fulfilled, (state, action) => {
                const payloadData = action?.payload?.data || action?.payload?.course?.lectures;
                if (payloadData) {
                    if (Array.isArray(payloadData)) {
                        state.lectures = payloadData;
                    } else {
                        state.lectures.push(payloadData);
                    }
                }
            })
    }
});

export default lectureSlice.reducer;