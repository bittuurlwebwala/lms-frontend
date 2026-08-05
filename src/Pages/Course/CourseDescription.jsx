import { useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { BiRupee } from "react-icons/bi";
import { BsCheckCircleFill, BsPlayCircleFill, BsLockFill } from "react-icons/bs";

import HomeLayout from "../../Layouts/HomeLayout";

function CourseDescription() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const { role, data } = useSelector((s) => s.auth);
  const userRole = role?.toUpperCase() || "";

  const courseImage =
    state?.image ||
    state?.thumbnail?.secure_url ||
    state?.thumbnail ||
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop";

  const totalLectures =
    state?.totalLectures ||
    state?.numberOfLectures ||
    state?.numberoflectures ||
    0;

  const instructorName =
    state?.instructor?.name ||
    state?.createdBy ||
    state?.instructor ||
    "Industry Expert";

  if (!state) {
    return (
      <HomeLayout>
        <div className="min-h-[90vh] flex items-center justify-center text-white px-6">
          <div className="text-center bg-gray-900 p-10 rounded-3xl border border-gray-800 shadow-2xl">
            <h1 className="text-3xl font-bold text-yellow-400">
              Course details unavailable
            </h1>
            <p className="mt-3 text-gray-400">
              Please go back to the courses page and select a course again.
            </p>
            <button
              onClick={() => navigate("/courses")}
              className="mt-6 px-6 py-3 bg-yellow-500 hover:bg-yellow-400 text-gray-950 font-bold rounded-xl transition-all"
            >
              Browse Courses
            </button>
          </div>
        </div>
      </HomeLayout>
    );
  }

  // Explicit free check: only free if isFree is true or price is explicitly set to 0
  const isFreeCourse =
    state?.isFree === true ||
    state?.isFree === 1 ||
    state?.isFree === "1" ||
    (state?.price !== undefined && state?.price !== null && Number(state?.price) === 0);

  const coursePrice = isFreeCourse ? 0 : Number(state?.price || 499);

  const hasAccess =
    userRole === "ADMIN" ||
    userRole === "TEACHER" ||
    data?.subscription?.status === "active" ||
    isFreeCourse;

  return (
    <HomeLayout>
      <div className="min-h-[90vh] py-12 px-6 lg:px-20 bg-gray-950 text-white font-sans flex items-center justify-center">
        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-10 bg-gray-900/60 p-8 md:p-12 rounded-3xl border border-gray-800 shadow-2xl backdrop-blur-md">
          
          {/* Left Column: Image & Action Box */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="relative group overflow-hidden rounded-2xl border border-gray-800 shadow-lg">
              <img
                className="w-full h-64 md:h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                alt="Course Thumbnail"
                src={courseImage}
              />
              <div className="absolute top-4 left-4">
                {isFreeCourse ? (
                  <span className="bg-emerald-500 text-gray-950 font-black text-xs px-4 py-1.5 rounded-full shadow-lg border border-emerald-400">
                    FREE (₹0)
                  </span>
                ) : (
                  <span className="bg-yellow-500 text-gray-950 font-black text-sm px-4 py-1.5 rounded-full shadow-lg border border-yellow-400 flex items-center gap-0.5">
                    <BiRupee size={16} /> {coursePrice}
                  </span>
                )}
              </div>
            </div>

            {/* Price & Buy Action Card */}
            <div className="bg-gray-800/40 p-6 rounded-2xl border border-gray-700/50 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-400 font-bold text-xs uppercase tracking-widest">Course Price</span>
                <span className="text-2xl md:text-3xl font-black text-yellow-400 flex items-center">
                  {isFreeCourse ? (
                    "FREE"
                  ) : (
                    <>
                      <BiRupee size={28} /> {coursePrice}
                    </>
                  )}
                </span>
              </div>

              <div className="space-y-2 text-xs text-gray-300 font-medium">
                <p className="flex items-center gap-2">
                  <BsCheckCircleFill className="text-emerald-400 shrink-0" /> Full lifetime access to all lectures
                </p>
                <p className="flex items-center gap-2">
                  <BsCheckCircleFill className="text-emerald-400 shrink-0" /> Access on mobile, tablet & desktop
                </p>
                <p className="flex items-center gap-2">
                  <BsCheckCircleFill className="text-emerald-400 shrink-0" /> Certificate of completion included
                </p>
              </div>

              {hasAccess ? (
                <button
                  onClick={() => navigate("/course/displaylectures", { state: { ...state, price: coursePrice, isFree: isFreeCourse } })}
                  className="w-full py-4 bg-yellow-500 hover:bg-yellow-400 text-gray-950 font-black text-base uppercase tracking-wider rounded-xl transition-all shadow-[0_0_20px_rgba(234,179,8,0.3)] flex items-center justify-center gap-2"
                >
                  <BsPlayCircleFill size={20} /> Watch Lectures Now
                </button>
              ) : (
                <button
                  onClick={() => navigate("/checkout", { state: { ...state, price: coursePrice, isFree: isFreeCourse } })}
                  className="w-full py-4 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-gray-950 font-black text-base uppercase tracking-wider rounded-xl transition-all shadow-[0_0_25px_rgba(234,179,8,0.4)] flex items-center justify-center gap-2 active:scale-95"
                >
                  <BsLockFill size={18} /> Subscribe & Buy — ₹{coursePrice}
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Course Details */}
          <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="bg-yellow-500/10 text-yellow-400 text-xs font-extrabold px-3 py-1 rounded-full border border-yellow-500/20 uppercase tracking-widest">
                {state?.category || "General Course"}
              </span>

              <h1 className="text-3xl md:text-4xl font-black text-white leading-tight">
                {state?.title}
              </h1>

              <div className="flex flex-wrap gap-6 pt-2 border-y border-gray-800 py-4 text-sm font-semibold">
                <div>
                  <p className="text-gray-500 text-xs font-black uppercase tracking-wider">Instructor</p>
                  <p className="text-yellow-400 font-bold mt-0.5">{instructorName}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs font-black uppercase tracking-wider">Total Lectures</p>
                  <p className="text-white font-bold mt-0.5">{totalLectures} Lectures</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs font-black uppercase tracking-wider">Price Tag</p>
                  <p className="text-emerald-400 font-bold mt-0.5">
                    {isFreeCourse ? "Free Course" : `₹${coursePrice} INR`}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">Course Overview</h3>
                <p className="text-gray-300 leading-relaxed font-normal whitespace-pre-line text-sm md:text-base">
                  {state?.description || "No detailed description provided for this course."}
                </p>
              </div>
            </div>

            {/* Bottom Note */}
            <div className="bg-gray-800/20 p-4 rounded-xl border border-gray-800 text-xs text-gray-400 flex items-center justify-between">
              <span>Subscribe today to get full access to all courses!</span>
              <button
                onClick={() => navigate("/courses")}
                className="text-yellow-400 font-bold hover:underline"
              >
                Explore More Courses →
              </button>
            </div>

          </div>

        </div>
      </div>
    </HomeLayout>
  );
}

export default CourseDescription;
