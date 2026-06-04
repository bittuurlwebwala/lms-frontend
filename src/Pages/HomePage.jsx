import { FiArrowRight, FiPhone } from "react-icons/fi";
import { Link } from "react-router-dom";

import HomePageImage from "../Assets/Images/young-student-sitting-table-use-laptop.jpg";
import HomeLayout from "../Layouts/HomeLayout";

function HomePage() {
    return (
        <HomeLayout>
            <div className="relative min-h-[90vh] w-full flex items-center justify-center bg-gray-900 overflow-hidden">

                {/* Background decorative elements */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                    <div className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-yellow-500/10 rounded-full blur-[120px] pointer-events-none"></div>
                    <div className="absolute left-[-10%] bottom-[-10%] w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none"></div>
                    <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]"></div>
                </div>

                <div className="flex flex-col-reverse lg:flex-row items-center justify-between w-full max-w-7xl px-6 lg:px-12 py-12 z-10 gap-16 lg:gap-8 min-h-[75vh]">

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
                                We have a massive library of premium courses taught by world-class, highly skilled faculties — all at a very affordable cost.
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
                            {/* Inner dynamic glowing backdrop for the image */}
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
        </HomeLayout>
    );
}

export default HomePage;