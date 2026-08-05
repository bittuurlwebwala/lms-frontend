import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";

import HomeLayout from "../../Layouts/HomeLayout";
import { deleteCourseLecture, getCourseLectures } from "../../Redux/Slices/LectureSlice";

/**
 * Analyzes a video URL and returns info about how to play it.
 * type: "youtube" | "direct" | "unsupported" | "none"
 */
function getVideoInfo(url) {
    if (!url) return { type: "none", embedUrl: null, raw: url };

    // Already embed URL
    if (url.includes("youtube.com/embed/"))
        return { type: "youtube", embedUrl: url, raw: url };

    // youtu.be short URL
    const shortMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
    if (shortMatch)
        return { type: "youtube", embedUrl: `https://www.youtube.com/embed/${shortMatch[1]}`, raw: url };

    // youtube.com/watch?v=
    const watchMatch = url.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
    if (watchMatch)
        return { type: "youtube", embedUrl: `https://www.youtube.com/embed/${watchMatch[1]}`, raw: url };

    // Direct video file
    if (/\.(mp4|webm|ogg|mov|avi|mkv)(\?|$)/i.test(url))
        return { type: "direct", embedUrl: null, raw: url };

    // Cloudinary video
    if (url.includes("cloudinary.com"))
        return { type: "direct", embedUrl: null, raw: url };

    // Unsupported (Instagram, etc.)
    return { type: "unsupported", embedUrl: null, raw: url };
}

function Displaylectures() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { state } = useLocation();
    const { lectures } = useSelector((s) => s.lecture);
    const { role } = useSelector((s) => s.auth);

    const [currentVideo, setCurrentVideo] = useState(0);
    // Case-insensitive check — works whether backend returns "admin" or "ADMIN"
    const isAdmin = role?.toUpperCase() === "ADMIN";

    async function onLectureDelete(courseId, lectureId) {
        await dispatch(deleteCourseLecture({ courseId, lectureId }));
        await dispatch(getCourseLectures(courseId));
        setCurrentVideo(0);
    }

    useEffect(() => {
        if (!state) navigate("/courses");
        dispatch(getCourseLectures(state._id));
    }, []);

    const currentLecture = lectures?.[currentVideo];
    const rawVideoUrl = currentLecture?.videoUrl || currentLecture?.lecture?.secure_url || "";
    const videoInfo = getVideoInfo(rawVideoUrl);

    return (
        <HomeLayout>
            <div className="min-h-[90vh] bg-gray-950 text-white py-10 px-4 md:px-10">

                {/* Course Header */}
                <div className="text-center mb-8">
                    <h1 className="text-2xl md:text-3xl font-bold text-yellow-400">{state?.title}</h1>
                    <p className="text-gray-400 text-sm mt-1">{state?.category && `Category: ${state.category}`}</p>
                </div>

                {lectures && lectures.length > 0 ? (
                    <div className="flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto">

                        {/* ── LEFT: Video Player ── */}
                        <div className="flex-1 space-y-4">
                            <div className="w-full aspect-video bg-black rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.5)] border border-gray-800">

                                {videoInfo.type === "youtube" && (
                                    <iframe
                                        key={videoInfo.embedUrl}
                                        src={videoInfo.embedUrl}
                                        title={currentLecture?.title}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        allowFullScreen
                                        className="w-full h-full"
                                    />
                                )}

                                {videoInfo.type === "direct" && (
                                    <video
                                        key={rawVideoUrl}
                                        src={rawVideoUrl}
                                        className="w-full h-full object-contain"
                                        controls
                                        disablePictureInPicture
                                        controlsList="nodownload"
                                    />
                                )}

                                {videoInfo.type === "unsupported" && (
                                    <div className="flex flex-col items-center justify-center h-full gap-4 text-center px-6">
                                        <div className="text-5xl">⚠️</div>
                                        <div>
                                            <p className="text-yellow-400 font-bold text-lg mb-1">Video Cannot Be Embedded</p>
                                            <p className="text-gray-400 text-sm mb-4">
                                                This URL type ({rawVideoUrl?.split("/")[2]}) cannot be played directly.<br/>
                                                Please use a <span className="text-yellow-400 font-semibold">YouTube link</span> or a <span className="text-yellow-400 font-semibold">direct .mp4 URL</span> for lectures.
                                            </p>
                                            <a
                                                href={rawVideoUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-block px-5 py-2.5 bg-yellow-500 hover:bg-yellow-400 text-gray-950 font-bold rounded-xl text-sm transition-all"
                                            >
                                                Open Video in New Tab ↗
                                            </a>
                                        </div>
                                    </div>
                                )}

                                {(videoInfo.type === "none") && (
                                    <div className="flex items-center justify-center h-full text-gray-500">
                                        <p>No video available for this lecture.</p>
                                    </div>
                                )}
                            </div>

                            {/* Lecture Info */}
                            <div className="bg-gray-900 rounded-2xl p-5 border border-gray-800">
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-widest text-yellow-500 mb-1">
                                            Lecture {currentVideo + 1}
                                        </p>
                                        <h2 className="text-lg md:text-xl font-bold text-white">{currentLecture?.title}</h2>
                                        <p className="text-gray-400 mt-2 text-sm leading-relaxed">{currentLecture?.description}</p>
                                    </div>
                                    {currentLecture?.isFreePreview && (
                                        <span className="shrink-0 text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full">
                                            Free Preview
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* ── RIGHT: Lecture Playlist ── */}
                        <div className="w-full lg:w-80 xl:w-96 shrink-0">
                            <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden shadow-xl">
                                <div className="flex items-center justify-between px-4 py-4 border-b border-gray-800">
                                    <h3 className="font-bold text-yellow-400 text-base">Course Content</h3>
                                    <span className="text-xs text-gray-500 font-medium">
                                        {lectures.length} lecture{lectures.length !== 1 ? "s" : ""}
                                    </span>
                                </div>

                                {isAdmin && (
                                    <div className="px-4 py-3 border-b border-gray-800">
                                        <button
                                            onClick={() => navigate("/course/addlecture", { state: { ...state } })}
                                            className="w-full py-2 text-sm font-bold rounded-xl bg-yellow-500 hover:bg-yellow-400 text-gray-950 transition-all"
                                        >
                                            + Add New Lecture
                                        </button>
                                    </div>
                                )}

                                <ul className="divide-y divide-gray-800 max-h-[500px] overflow-y-auto">
                                    {lectures.map((lecture, idx) => (
                                        <li
                                            key={lecture._id}
                                            onClick={() => setCurrentVideo(idx)}
                                            className={`flex items-start gap-3 px-4 py-3 cursor-pointer transition-all group ${
                                                currentVideo === idx
                                                    ? "bg-yellow-500/10 border-l-2 border-yellow-400"
                                                    : "hover:bg-gray-800/60 border-l-2 border-transparent"
                                            }`}
                                        >
                                            <div className={`mt-0.5 shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                                                currentVideo === idx
                                                    ? "bg-yellow-400 text-gray-950"
                                                    : "bg-gray-700 text-gray-300 group-hover:bg-gray-600"
                                            }`}>
                                                {currentVideo === idx ? "▶" : idx + 1}
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <p className={`text-sm font-semibold truncate ${
                                                    currentVideo === idx ? "text-yellow-400" : "text-gray-200"
                                                }`}>
                                                    {lecture?.title}
                                                </p>
                                                {lecture?.isFreePreview && (
                                                    <span className="text-xs text-emerald-400 font-medium">Free Preview</span>
                                                )}
                                            </div>

                                            {isAdmin && (
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        onLectureDelete(state?._id, lecture?._id);
                                                    }}
                                                    className="shrink-0 text-xs text-red-400 hover:text-red-300 font-semibold opacity-0 group-hover:opacity-100 transition-all px-2 py-1 rounded-lg hover:bg-red-500/10"
                                                >
                                                    Delete
                                                </button>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center gap-6 min-h-[50vh] text-center">
                        <div className="text-6xl">📭</div>
                        <h2 className="text-2xl font-bold text-gray-400">No lectures yet</h2>
                        <p className="text-gray-500">This course doesn&apos;t have any lectures added yet.</p>
                        {isAdmin && (
                            <button
                                onClick={() => navigate("/course/addlecture", { state: { ...state } })}
                                className="mt-2 px-6 py-3 font-bold rounded-xl bg-yellow-500 hover:bg-yellow-400 text-gray-950 transition-all"
                            >
                                + Add First Lecture
                            </button>
                        )}
                    </div>
                )}
            </div>
        </HomeLayout>
    );
}

export default Displaylectures;