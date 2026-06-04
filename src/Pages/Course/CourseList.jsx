import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import CourseCard from "../../Components/CourseCard";
import HomeLayout from "../../Layouts/HomeLayout";
import { getAllCourses } from "../../Redux/Slices/CourseSlice";

function CourseList() {
    const dispatch = useDispatch();

    const { courseData } = useSelector((state) => state.course);

    async function loadCourses() {
        await dispatch(getAllCourses());
    }

    useEffect(() => {
        loadCourses();
    }, []);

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
                            Browse our extensive library of premium courses to jumpstart your career and learning journey.
                        </p>
                    </div>
                </div>

                <div className="z-10 mb-10 flex flex-wrap justify-center sm:justify-center md:justify-start gap-8 lg:gap-14">
                    {courseData && courseData.length > 0 ? (
                        courseData.map((element) => {
                            return <CourseCard key={element._id} data={element} />
                        })
                    ) : (
                        <div className="w-full text-center mt-20">
                            <h2 className="text-2xl font-bold text-gray-400">No courses available right now.</h2>
                            <p className="text-gray-500 mt-2">Check back later for new content!</p>
                        </div>
                    )}
                </div>

            </div>
        </HomeLayout>
    );

}

export default CourseList;