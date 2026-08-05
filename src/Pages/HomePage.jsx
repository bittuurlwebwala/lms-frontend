import { useEffect } from "react";
import { FiArrowRight, FiPhone } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import HomePageImage from "../Assets/Images/young-student-sitting-table-use-laptop.jpg";
import CourseCard from "../Components/CourseCard";
import HomeLayout from "../Layouts/HomeLayout";
import { getAllCourses } from "../Redux/Slices/CourseSlice";

function HomePage() {
    const dispatch = useDispatch();
    const { courseData } = useSelector((state) => state.course);

    useEffect(() => {
        dispatch(getAllCourses());
    }, [dispatch]);

    // Filter courses where price is 0 or marked as free
    const freeCourses = courseData?.filter(
        (course) =>
            Number(course?.price) === 0 ||
            course?.isFree === true ||
            course?.isFree === 1 ||
            course?.isFree === "1" ||
            !course?.price
    ) || [];

    return (
        <HomeLayout>
            <div className="flex flex-col w-full bg-gray-900 min-h-[90vh]">
                {/* HERO SECTION */}
                <div className="relative w-full flex items-center justify-center overflow-hidden py-12">
                    {/* Background decorative elements */}
                    <div className="absolute inset-0 z-0 overflow-hidden">
                        <div className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-yellow-500/10 rounded-full blur-[120px] pointer-events-none"></div>
                        <div className="absolute left-[-10%] bottom-[-10%] w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none"></div>
                        <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]"></div>
                    </div>

                    <div className="flex flex-col-reverse lg:flex-row items-center justify-between w-full max-w-7xl px-6 lg:px-12 py-12 z-10 gap-16 lg:gap-8 min-h-[70vh]">
                        {/* LEFT SIDE TEXT CONTENT */}
                        <div className="w-full lg:w-1/2 space-y-8 flex flex-col items-center lg:items-start text-center lg:text-left mt-8 lg:mt-0">
                            <div className="space-y-6">
                                <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight drop-shadow-xl leading-[1.1]">
                                    Find the best <br className="hidden md:block" />
                                    <span className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent drop-shadow-md">
                                        Online Courses
                                    </span>
                                </h1>
                                <p className="text-lg md:text-xl text-gray-300 max-w-lg font-medium leading-relaxed drop-shadow">
                                    We have a massive library of premium and free courses taught by world-class, highly skilled faculties.
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-5 items-center justify-center lg:justify-start w-full pt-4">
                                <Link to="/courses" className="w-full sm:w-auto">
                                    <button className="w-full sm:w-auto flex items-center justify-center px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 active:scale-[0.98] transition-all duration-300 rounded-xl font-bold text-lg text-gray-900 shadow-[0_0_20px_rgba(234,179,8,0.4)] hover:shadow-[0_0_35px_rgba(234,179,8,0.6)] group">
                                        Explore Courses
                                        <FiArrowRight className="ml-3 group-hover:translate-x-1.5 transition-transform duration-300" size={20} />
                                    </button>
                                </Link>

                                <Link to="/contact" className="w-full sm:w-auto">
                                    <button className="w-full sm:w-auto flex items-center justify-center px-8 py-4 border border-yellow-500/40 hover:border-yellow-400 bg-white/5 hover:bg-white/10 active:scale-[0.98] transition-all duration-300 rounded-xl font-bold text-lg text-yellow-400 shadow-sm backdrop-blur-md group">
                                        Contact Us
                                        <FiPhone className="ml-3 opacity-80 group-hover:scale-110 transition-transform duration-300" size={18} />
                                    </button>
                                </Link>
                            </div>
                        </div>

                        {/* RIGHT SIDE IMAGE */}
                        <div className="w-full lg:w-1/2 flex items-center justify-center mt-10 lg:mt-0">
                            <div className="relative group perspective-1000 w-[90%] sm:w-[80%] md:w-[70%] lg:w-full max-w-[600px]">
                                <div className="absolute inset-0 bg-gradient-to-tr from-yellow-500/30 to-cyan-500/30 blur-3xl rounded-3xl group-hover:blur-[80px] group-hover:opacity-80 transition-all duration-1000 opacity-60 scale-105"></div>

                                <img
                                    alt="homepage image"
                                    src={HomePageImage}
                                    className="relative z-10 w-full h-auto rounded-3xl object-cover drop-shadow-[0_20px_50px_rgba(0,0,0,0.6)] border border-white/10 transform transition-transform duration-700 ease-out group-hover:scale-[1.02] group-hover:-translate-y-3 group-hover:rotate-1"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* FREE COURSES SECTION (ACCESSIBLE WITHOUT LOGIN) */}
                <div className="w-full bg-gray-950 py-16 px-6 lg:px-12 z-10 border-t border-gray-800/60 relative">
                    <div className="max-w-7xl mx-auto space-y-10">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-800 pb-6">
                            <div>
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 mb-3">
                                    <span>✨ 100% Free Learning</span>
                                </div>
                                <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                                    Free Courses <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">(0 ₹)</span>
                                </h2>
                                <p className="text-gray-400 mt-2 max-w-xl font-medium">
                                    Explore our collection of free courses available to everyone without requiring login!
                                </p>
                            </div>
                            <Link to="/courses" className="text-yellow-400 hover:text-yellow-300 font-bold flex items-center gap-2 group">
                                Explore All Courses
                                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>

                        <div className="flex flex-wrap justify-center sm:justify-start gap-8">
                            {freeCourses && freeCourses.length > 0 ? (
                                freeCourses.map((element) => (
                                    <CourseCard key={element._id || element.id} data={element} />
                                ))
                            ) : courseData && courseData.length > 0 ? (
                                courseData.map((element) => (
                                    <CourseCard key={element._id || element.id} data={element} />
                                ))
                            ) : (
                                <div className="w-full text-center py-12 bg-gray-900/50 rounded-2xl border border-gray-800">
                                    <h3 className="text-2xl font-bold text-gray-400">No courses available right now</h3>
                                    <p className="text-gray-500 mt-2">Check back soon for new free learning material!</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </HomeLayout>
    );
}

export default HomePage;