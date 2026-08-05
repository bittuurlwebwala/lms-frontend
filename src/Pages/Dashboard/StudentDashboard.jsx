import { useEffect } from "react";
import { BsPlayCircleFill, BsBook, BsCheckCircleFill } from "react-icons/bs";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import HomeLayout from "../../Layouts/HomeLayout";
import { getAllCourses } from "../../Redux/Slices/CourseSlice";

function StudentDashboard() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const userData = useSelector((state) => state?.auth?.data);
    const courses = useSelector((state) => state?.course?.courseData) || [];

    useEffect(() => {
        dispatch(getAllCourses());
    }, [dispatch]);

    return (
        <HomeLayout>
            <div className="min-h-[90vh] py-10 px-6 lg:px-20 bg-gray-950 text-white font-sans">
                <div className="max-w-7xl mx-auto space-y-12">
                    
                    {/* Welcome Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gray-800/50 pb-8">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                                Student Learning Hub
                            </h1>
                            <p className="text-gray-400 mt-2 font-medium">Welcome, {userData?.name || "Student"}! Continue your learning journey.</p>
                        </div>
                        <button
                            onClick={() => navigate("/courses")}
                            className="px-6 py-3.5 bg-yellow-500 hover:bg-yellow-400 text-gray-950 font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(234,179,8,0.3)] active:scale-95 flex items-center gap-2"
                        >
                            <BsBook size={20} />
                            Explore All Courses
                        </button>
                    </div>

                    {/* Stats Summary */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-gray-900/40 backdrop-blur-md border border-gray-800 p-6 rounded-2xl flex items-center justify-between">
                            <div>
                                <p className="text-gray-400 text-xs font-black uppercase tracking-[0.2em]">Available Courses</p>
                                <h3 className="text-3xl font-black mt-1">{courses.length}</h3>
                            </div>
                            <div className="p-4 bg-yellow-500/10 rounded-2xl text-yellow-500">
                                <BsBook size={30} />
                            </div>
                        </div>

                        <div className="bg-gray-900/40 backdrop-blur-md border border-gray-800 p-6 rounded-2xl flex items-center justify-between">
                            <div>
                                <p className="text-gray-400 text-xs font-black uppercase tracking-[0.2em]">Subscription Status</p>
                                <h3 className="text-2xl font-bold mt-1 text-emerald-400">
                                    {userData?.subscription?.status === "active" || userData?.role === "ADMIN" ? "Active VIP" : "Free Plan"}
                                </h3>
                            </div>
                            <div className="p-4 bg-emerald-500/10 rounded-2xl text-emerald-400">
                                <BsCheckCircleFill size={30} />
                            </div>
                        </div>

                        <div className="bg-gray-900/40 backdrop-blur-md border border-gray-800 p-6 rounded-2xl flex items-center justify-between">
                            <div>
                                <p className="text-gray-400 text-xs font-black uppercase tracking-[0.2em]">Learner Role</p>
                                <h3 className="text-2xl font-bold mt-1 uppercase text-yellow-400">{userData?.role || "Student"}</h3>
                            </div>
                            <div className="p-4 bg-blue-500/10 rounded-2xl text-blue-400">
                                <BsPlayCircleFill size={30} />
                            </div>
                        </div>
                    </div>

                    {/* Course Cards Grid */}
                    <div className="space-y-6">
                        <h2 className="text-2xl font-black tracking-tight text-yellow-400">Your Learning Catalog</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {courses.map((course) => (
                                <div key={course._id} className="bg-gray-900/60 border border-gray-800 rounded-2xl overflow-hidden shadow-xl hover:border-yellow-500/40 transition-all flex flex-col justify-between">
                                    <div>
                                        <img 
                                            src={course?.thumbnail?.secure_url || course?.image || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop"} 
                                            alt={course?.title}
                                            className="w-full h-44 object-cover" 
                                        />
                                        <div className="p-6 space-y-3">
                                            <span className="text-xs font-bold uppercase tracking-widest bg-yellow-500/10 text-yellow-400 px-3 py-1 rounded-full border border-yellow-500/20">
                                                {course?.category || "General"}
                                            </span>
                                            <h3 className="text-xl font-bold text-white line-clamp-1">{course?.title}</h3>
                                            <p className="text-gray-400 text-sm line-clamp-2">{course?.description}</p>
                                        </div>
                                    </div>
                                    <div className="p-6 pt-0">
                                        <button
                                            onClick={() => navigate("/course/displaylectures", { state: { ...course } })}
                                            className="w-full py-3 bg-yellow-500 hover:bg-yellow-400 text-gray-950 font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-yellow-500/20"
                                        >
                                            <BsPlayCircleFill size={18} /> Start Watching
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {courses.length === 0 && (
                            <div className="text-center py-20 text-gray-500">
                                No courses available right now. Check back soon!
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </HomeLayout>
    );
}

export default StudentDashboard;
