export const BASE_URL = import.meta.env.VITE_BASE_URL || "https://project-t90rp.vercel.app/api/";

export const ENDPOINTS = {
  AUTH: {
    REGISTER: "users/register", // or "users/register" if backend uses that
    LOGIN: "users/login",
    LOGOUT: "users/logout",
    GET_USER_DATA: "users/profile",
    UPDATE_PROFILE: "users/profile",
  },
  CONTACT: "contact",
  COURSE: {
    CREATE: "courses/create-course",
    GET_ALL: "courses/all-courses",
    DELETE: "courses",
  },
  // Add course, lecture endpoints here centrally
  LECTURE: {
    CREATE: "lectures/createLecture",
    GET_ALL: "lectures/getLectures",
    DELETE: "lectures/deleteLecture",
  },
  PROGRESS: {
    UPDATE: "progress/updateProgress",
    GET: "progress/getCourseProgress",
  }
};
