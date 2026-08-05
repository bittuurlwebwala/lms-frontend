import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { toast } from "react-hot-toast";

import axiosInstance from "../../Helpers/axiosInstance";
import { ENDPOINTS } from "../../Constants/endpoints";

const initialState = {
  courseData: [],
};

export const getAllCourses = createAsyncThunk("/course/get", async () => {
  try {
    const response = axiosInstance.get(ENDPOINTS.COURSE.GET_ALL);
    toast.promise(response, {
      loading: "loading course data...",
      success: "Courses loaded successfully",
      error: "Failed to get the courses",
    });

    const result = await response;
    return result?.data?.data || [];
  } catch (error) {
    toast.error(error?.response?.data?.message);
    return [];
  }
});

export const deleteCourse = createAsyncThunk("/course/delete", async (id) => {
  try {
    const response = axiosInstance.delete(`${ENDPOINTS.COURSE.DELETE}/${id}`);
    toast.promise(response, {
      loading: "deleting course ...",
      success: "Courses deleted successfully",
      error: "Failed to delete the courses",
    });

    return (await response).data;
  } catch (error) {
    toast.error(error?.response?.data?.message);
  }
});

export const createNewCourse = createAsyncThunk(
  "/course/create",
  async (data) => {
    try {
      let formData = new FormData();
      formData.append("title", data?.title);
      formData.append("description", data?.description);
      formData.append("category", data?.category);
      formData.append("instructor", data?.instructor);
      formData.append("image", data?.image);
      formData.append("price", data?.price || 0);
      formData.append("isFree", data?.isFree ? 1 : 0);
      formData.append("isPublished", data?.isPublished ? 1 : 0);

      const response = axiosInstance.post(ENDPOINTS.COURSE.CREATE, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.promise(response, {
        loading: "Creating new course",
        success: "Course created successfully",
        error: "Failed to create course",
      });

      return (await response).data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  },
);

const courseSlice = createSlice({
  name: "courses",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getAllCourses.fulfilled, (state, action) => {
      if (action.payload) {
        state.courseData = [...action.payload];
      }
    })
    .addCase(createNewCourse.fulfilled, (state, action) => {
      if (action.payload?.course) {
        state.courseData.push(action.payload.course);
      } else if (action.payload?.data) {
        state.courseData.push(action.payload.data);
      }
    });
  },
});

export default courseSlice.reducer;
