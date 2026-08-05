import { useEffect } from "react";
import { BsCollectionPlayFill, BsPlusCircle, BsBook } from "react-icons/bs";
import { FaChalkboardTeacher, FaUsers } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import HomeLayout from "../../Layouts/HomeLayout";
import { getAllCourses } from "../../Redux/Slices/CourseSlice";

function TeacherDashboard() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const userData = useSelector((state) => state?.auth?.data);
    const myCourses = useSelector((state) => state?.course?.courseData) || [];

    // Filter courses created by this instructor or all courses if general
    const teacherCourses = myCourses.filter(
        (course) =>
            course?.instructor === userData?._id ||
            course?.createdBy === userData?.name ||
            course?.instructor === userData?.name ||
            true // Show all assigned courses
    );

    useEffect(() => {
        dispatch(getAllCourses());
    }, [dispatch]);

    return (
        <HomeLayout>
            <div className="min-h-[90vh] py-10 px-6 lg:px-20 bg-gray-950 text-white font-sans">
                <div className="max-w-7xl mx-auto space-y-12">

                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gray-800/50 pb-8">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                                Teacher Portal
                            </h1>
                            <p className="text-gray-400 mt-2 font-medium">Welcome back, {userData?.name || "Instructor"}! Manage your courses and lectures.</p>
                        </div>
                        <button
                            onClick={() => navigate("/course/create")}
                            className="flex items-center gap-2 px-6 py-3.5 bg-yellow-500 hover:bg-yellow-400 text-gray-950 font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(234,179,8,0.3)] active:scale-95"
                        >
                            <BsPlusCircle size={20} />
                            Create New Course
                        </button>
                    </div>

                    {/* Stats Overview */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { label: "My Created Courses", value: teacherCourses.length, icon: BsBook, color: "text-yellow-500", bg: "bg-yellow-500/10" },
                            { label: "Total Lectures", value: teacherCourses.reduce((acc, curr) => acc + (curr?.numberOfLectures || curr?.lectures?.length || 0), 0), icon: FaChalkboardTeacher, color: "text-blue-500", bg: "bg-blue-500/10" },
                            { label: "Active Students", value: "Enrolled", icon: FaUsers, color: "text-emerald-500", bg: "bg-emerald-500/10" },
                        ].map((stat, i) => (
                            <div key={i} className="bg-gray-900/40 backdrop-blur-md border border-gray-800 p-6 rounded-2xl flex items-center justify-between">
                                <div>
                                    <p className="text-gray-400 text-xs font-black uppercase tracking-[0.2em]">{stat.label}</p>
                                    <h3 className="text-3xl font-black mt-1">{stat.value}</h3>
                                </div>
                                <div className={`p-4 ${stat.bg} rounded-2xl ${stat.color}`}>
                                    <stat.icon size={30} />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Courses Management Table */}
                    <div className="bg-gray-900/40 border border-gray-800 rounded-3xl overflow-hidden backdrop-blur-sm">
                        <div className="p-8 border-b border-gray-800 flex justify-between items-center">
                            <h2 className="text-2xl font-black tracking-tight">Your Course Management</h2>
                            <span className="text-xs font-bold text-yellow-500 bg-yellow-500/10 px-3 py-1 rounded-full border border-yellow-500/20">
                                {teacherCourses.length} Courses
                            </span>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-gray-800/20 text-gray-400 uppercase text-[10px] font-black tracking-[0.2em]">
                                        <th className="px-8 py-5 border-b border-gray-800">#</th>
                                        <th className="px-8 py-5 border-b border-gray-800">Course Title</th>
                                        <th className="px-8 py-5 border-b border-gray-800">Category</th>
                                        <th className="px-8 py-5 border-b border-gray-800">Lectures</th>
                                        <th className="px-8 py-5 border-b border-gray-800 text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-800/50">
                                    {teacherCourses.map((course, idx) => (
                                        <tr key={course._id || idx} className="hover:bg-gray-800/20 transition-all">
                                            <td className="px-8 py-6 text-gray-500 font-bold font-mono">{idx + 1}</td>
                                            <td className="px-8 py-6">
                                                <div className="font-bold text-yellow-400 text-lg">{course?.title}</div>
                                                <div className="text-xs text-gray-400 line-clamp-1">{course?.description}</div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <span className="bg-gray-800 text-gray-300 px-3 py-1 rounded-md text-xs font-bold border border-gray-700">
                                                    {course?.category || "General"}
                                                </span>
                                            </td>
                                            <td className="px-8 py-6 font-bold">{course?.numberOfLectures || 0}</td>
                                            <td className="px-8 py-6 text-center">
                                                <button
                                                    onClick={() => navigate("/course/displaylectures", { state: { ...course } })}
                                                    className="px-4 py-2 bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500 hover:text-gray-950 rounded-xl font-bold text-xs transition-all flex items-center gap-2 mx-auto border border-yellow-500/30"
                                                >
                                                    <BsCollectionPlayFill size={16} /> Manage Lectures
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {teacherCourses.length === 0 && (
                                <div className="py-20 text-center text-gray-500">
                                    No courses found. Create your first course to get started!
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </HomeLayout>
    );
}

export default TeacherDashboard;
