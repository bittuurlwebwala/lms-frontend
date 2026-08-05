import { useNavigate } from "react-router-dom";
import { BiRupee } from "react-icons/bi";

function CourseCard({ data }) {
  const navigate = useNavigate();
  const courseImage =
    data?.image ||
    data?.thumbnail?.secure_url ||
    data?.thumbnail ||
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop";
  const totalLectures =
    data?.totalLectures ||
    data?.numberOfLectures ||
    data?.numberoflectures ||
    0;
  const instructorName =
    data?.instructor?.name || data?.createdBy || data?.instructor || "Unknown";

  // Course is free ONLY if explicitly marked isFree or price is 0 (and explicitly set)
  const isFreeCourse =
    data?.isFree === true ||
    data?.isFree === 1 ||
    data?.isFree === "1" ||
    (data?.price !== undefined && data?.price !== null && Number(data?.price) === 0);

  const coursePrice = isFreeCourse ? 0 : Number(data?.price || 499);

  return (
    <div
      onClick={() => navigate("/course/description/", { state: { ...data, price: coursePrice, isFree: isFreeCourse } })}
      className="text-white w-full sm:w-[22rem] h-auto min-h-[430px] shadow-[0_0_15px_rgba(0,0,0,0.5)] rounded-2xl cursor-pointer group overflow-hidden bg-gray-900 border border-white/10 hover:border-yellow-500/50 hover:shadow-[0_0_25px_rgba(234,179,8,0.3)] transition-all duration-300 flex flex-col transform hover:-translate-y-1"
    >
      <div className="overflow-hidden h-48 w-full relative">
        <img
          className="h-48 w-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
          src={courseImage}
          alt={data?.title || "course thumbnail"}
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300"></div>
        {isFreeCourse ? (
          <div className="absolute top-3 left-3 bg-emerald-500 text-gray-950 text-xs font-extrabold px-3 py-1 rounded-full drop-shadow-md border border-emerald-400 shadow-emerald-500/30">
            FREE (₹0)
          </div>
        ) : (
          <div className="absolute top-3 left-3 bg-yellow-500 text-gray-950 text-xs font-extrabold px-3.5 py-1 rounded-full drop-shadow-md border border-yellow-400 flex items-center gap-0.5">
            <BiRupee size={15} /> {coursePrice}
          </div>
        )}
        <div className="absolute bottom-3 right-3 bg-gray-900/90 text-yellow-400 text-xs font-bold px-3 py-1 rounded-full drop-shadow-md border border-yellow-500/40 backdrop-blur-md">
          {data?.category || "General"}
        </div>
      </div>

      <div className="p-5 space-y-3 text-white flex-grow flex flex-col justify-between relative bg-gray-900/90 backdrop-blur-sm z-10 border-t border-white/10">
        <div className="space-y-2">
          <h2 className="text-xl font-extrabold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent line-clamp-2 min-h-[56px] leading-tight">
            {data?.title || "Course Title"}
          </h2>
          <p className="line-clamp-2 text-sm text-gray-300 font-medium leading-relaxed">
            {data?.description || "Course description unavailable."}
          </p>
        </div>

        <div className="pt-4 border-t border-gray-700/60 space-y-1 mt-auto">
          <p className="font-semibold text-sm flex items-center justify-between">
            <span className="text-gray-400">Total Lectures:</span>
            <span className="text-white drop-shadow-sm">{totalLectures}</span>
          </p>
          <p className="font-semibold text-sm flex items-center justify-between">
            <span className="text-gray-400">Instructor:</span>
            <span className="text-yellow-500 truncate max-w-[140px] text-right drop-shadow-sm">
              {instructorName}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default CourseCard;
