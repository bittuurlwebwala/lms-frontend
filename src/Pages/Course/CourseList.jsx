import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import CourseCard from "../../Components/CourseCard";
import HomeLayout from "../../Layouts/HomeLayout";
import { getAllCourses } from "../../Redux/Slices/CourseSlice";

function CourseList() {
    const dispatch = useDispatch();
    const [filter, setFilter] = useState("ALL"); // "ALL", "FREE", "PAID"

    const { courseData } = useSelector((state) => state.course);

    async function loadCourses() {
        await dispatch(getAllCourses());
    }

    useEffect(() => {
        loadCourses();
    }, []);

    const filteredCourses = courseData?.filter((course) => {
        const isFree =
            Number(course?.price) === 0 ||
            course?.isFree === true ||
            course?.isFree === 1 ||
            course?.isFree === "1" ||
            !course?.price;

        if (filter === "FREE") return isFree;
        if (filter === "PAID") return !isFree;
        return true;
    }) || [];

    return (
        <HomeLayout>
            <div className="min-h-[90vh] bg-gray-900 flex flex-col pt-16 lg:pt-24 px-6 md:px-12 lg:px-20 text-white pb-20 relative overflow-hidden">

                {/* Decorative background elements */}
                <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-10 right-10 w-96 h-96 bg-yellow-500/10 rounded-full blur-[120px]"></div>
                    <div className="absolute bottom-10 left-10 w-96 h-96 bg-cyan-600/10 rounded-full blur-[120px]"></div>
                </div>

                <div className="z-10 w-full mb-12 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gray-700/50 pb-6">
                    <div>
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight drop-shadow-lg">
                            Explore Courses by <br className="hidden md:block" />
                            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                                Industry Experts
                            </span>
                        </h1>
                        <p className="mt-4 text-gray-300 font-medium max-w-xl">
                            Browse our extensive library of premium and free courses to jumpstart your career and learning journey.
                        </p>
                    </div>

                    {/* Filter Tabs */}
                    <div className="flex items-center gap-2 bg-gray-800/80 p-1.5 rounded-xl border border-gray-700/60 backdrop-blur-md self-center md:self-end">
                        <button
                            onClick={() => setFilter("ALL")}
                            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                                filter === "ALL"
                                    ? "bg-yellow-500 text-gray-950 shadow-md"
                                    : "text-gray-300 hover:text-white hover:bg-gray-700/50"
                            }`}
                        >
                            All Courses ({courseData?.length || 0})
                        </button>
                        <button
                            onClick={() => setFilter("FREE")}
                            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-1.5 ${
                                filter === "FREE"
                                    ? "bg-emerald-500 text-gray-950 shadow-md"
                                    : "text-gray-300 hover:text-emerald-400 hover:bg-gray-700/50"
                            }`}
                        >
                            <span>✨ Free (0 ₹)</span>
                        </button>
                        <button
                            onClick={() => setFilter("PAID")}
                            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                                filter === "PAID"
                                    ? "bg-yellow-500 text-gray-950 shadow-md"
                                    : "text-gray-300 hover:text-white hover:bg-gray-700/50"
                            }`}
                        >
                            Paid Courses
                        </button>
                    </div>
                </div>

                <div className="z-10 mb-10 flex flex-wrap justify-center sm:justify-center md:justify-start gap-8 lg:gap-14">
                    {filteredCourses && filteredCourses.length > 0 ? (
                        filteredCourses.map((element) => {
                            return <CourseCard key={element._id || element.id} data={element} />;
                        })
                    ) : (
                        <div className="w-full text-center mt-20">
                            <h2 className="text-2xl font-bold text-gray-400">
                                {filter === "FREE" ? "No free courses available right now." : "No courses available right now."}
                            </h2>
                            <p className="text-gray-500 mt-2">Check back later for new content!</p>
                        </div>
                    )}
                </div>

            </div>
        </HomeLayout>
    );
}

export default CourseList;