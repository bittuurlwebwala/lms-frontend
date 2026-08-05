import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { AiOutlineArrowLeft } from "react-icons/ai";
import { FiLink, FiFileText, FiType } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";

import HomeLayout from "../../Layouts/HomeLayout";
import { addCourseLecture } from "../../Redux/Slices/LectureSlice";

function AddLecture() {

    const courseDetails = useLocation().state;
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [userInput, setUserInput] = useState({
        id: courseDetails?._id,
        title: "",
        description: "",
        videoUrl: "",
        isFreePreview: false,
    });

    function handleInputChange(e) {
        const { name, value, type, checked } = e.target;
        setUserInput({
            ...userInput,
            [name]: type === "checkbox" ? checked : value
        });
    }

    function isValidYouTubeUrl(url) {
        return (
            url.includes("youtu.be/") ||
            url.includes("youtube.com/watch") ||
            url.includes("youtube.com/embed")
        );
    }

    async function onFormSubmit(e) {
        e.preventDefault();
        if (!userInput.title || !userInput.description || !userInput.videoUrl) {
            toast.error("All fields are mandatory");
            return;
        }
        if (!isValidYouTubeUrl(userInput.videoUrl)) {
            toast.error("Please enter a valid YouTube URL");
            return;
        }
        const response = await dispatch(addCourseLecture(userInput));
        if (response?.payload?.success) {
            navigate(-1);
            setUserInput({
                id: courseDetails?._id,
                title: "",
                description: "",
                videoUrl: "",
                isFreePreview: false,
            });
        }
    }

    useEffect(() => {
        if (!courseDetails) navigate("/courses");
    }, []);

    function getEmbedUrl(url) {
        if (!url) return null;
        const short = url.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
        if (short) return `https://www.youtube.com/embed/${short[1]}`;
        const watch = url.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
        if (watch) return `https://www.youtube.com/embed/${watch[1]}`;
        if (url.includes("youtube.com/embed/")) return url;
        return null;
    }

    const previewEmbedUrl = getEmbedUrl(userInput.videoUrl);

    return (
        <HomeLayout>
            <div className="min-h-[90vh] bg-gray-950 text-white flex items-center justify-center px-4 py-16">
                <div className="w-full max-w-2xl bg-gray-900 rounded-3xl border border-gray-800 shadow-2xl overflow-hidden">

                    {/* Header */}
                    <div className="flex items-center gap-4 px-8 py-6 border-b border-gray-800">
                        <button
                            onClick={() => navigate(-1)}
                            className="text-yellow-500 hover:text-yellow-400 transition-colors text-2xl"
                        >
                            <AiOutlineArrowLeft />
                        </button>
                        <div>
                            <h1 className="text-xl font-black text-white">Add New Lecture</h1>
                            <p className="text-gray-400 text-sm mt-0.5">{courseDetails?.title}</p>
                        </div>
                    </div>

                    <form onSubmit={onFormSubmit} className="flex flex-col gap-6 px-8 py-8">

                        {/* Title */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-500 flex items-center gap-1.5">
                                <FiType size={12} /> Lecture Title
                            </label>
                            <input
                                type="text"
                                name="title"
                                placeholder="e.g. Introduction to React Hooks"
                                onChange={handleInputChange}
                                value={userInput.title}
                                className="bg-gray-800/50 px-4 py-3 rounded-xl border border-gray-700 focus:border-yellow-500 focus:outline-none transition-all placeholder:text-gray-600 font-medium text-sm"
                            />
                        </div>

                        {/* Description */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-500 flex items-center gap-1.5">
                                <FiFileText size={12} /> Description
                            </label>
                            <textarea
                                name="description"
                                placeholder="Describe what students will learn in this lecture..."
                                onChange={handleInputChange}
                                value={userInput.description}
                                rows={4}
                                className="bg-gray-800/50 px-4 py-3 rounded-xl border border-gray-700 focus:border-yellow-500 focus:outline-none transition-all placeholder:text-gray-600 font-medium text-sm resize-none"
                            />
                        </div>

                        {/* YouTube URL */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-500 flex items-center gap-1.5">
                                <FiLink size={12} /> YouTube Video URL
                            </label>
                            <input
                                type="url"
                                name="videoUrl"
                                placeholder="https://youtu.be/... or https://youtube.com/watch?v=..."
                                onChange={handleInputChange}
                                value={userInput.videoUrl}
                                className="bg-gray-800/50 px-4 py-3 rounded-xl border border-gray-700 focus:border-yellow-500 focus:outline-none transition-all placeholder:text-gray-600 font-medium text-sm"
                            />
                            <p className="text-gray-600 text-xs mt-1">
                                Paste any YouTube link — share link, full URL, or embed URL are all supported.
                            </p>
                        </div>

                        {/* Live Video Preview */}
                        {previewEmbedUrl && (
                            <div className="flex flex-col gap-2">
                                <p className="text-xs font-black uppercase tracking-[0.2em] text-emerald-500">✓ Valid YouTube URL — Preview</p>
                                <div className="w-full aspect-video rounded-xl overflow-hidden border border-gray-700 bg-black">
                                    <iframe
                                        src={previewEmbedUrl}
                                        title="Video preview"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                        className="w-full h-full"
                                    />
                                </div>
                            </div>
                        )}

                        {/* Free Preview Toggle */}
                        <label className="flex items-center gap-3 cursor-pointer select-none">
                            <div className="relative w-11 h-6 shrink-0">
                                <input
                                    type="checkbox"
                                    name="isFreePreview"
                                    checked={userInput.isFreePreview}
                                    onChange={handleInputChange}
                                    className="sr-only"
                                />
                                <div className={`absolute inset-0 rounded-full transition-all ${
                                    userInput.isFreePreview ? "bg-yellow-500" : "bg-gray-700"
                                }`} />
                                <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-all ${
                                    userInput.isFreePreview ? "translate-x-5" : "translate-x-0.5"
                                }`} />
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-gray-200">Free Preview</p>
                                <p className="text-xs text-gray-500">Allow non-enrolled students to watch this lecture</p>
                            </div>
                        </label>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="w-full py-4 rounded-xl font-black text-base uppercase tracking-[0.15em] bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-gray-950 transition-all shadow-[0_0_20px_rgba(234,179,8,0.3)] active:scale-[0.98] mt-2"
                        >
                            Add Lecture
                        </button>
                    </form>
                </div>
            </div>
        </HomeLayout>
    );
}

export default AddLecture;