export const BASE_URL = import.meta.env.VITE_BASE_URL;

console.log(BASE_URL);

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
        GET_ALL: "courses/create-course",
        DELETE: "courses"
    },
    // Add course, lecture endpoints here centrally
};
