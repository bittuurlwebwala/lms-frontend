import { useState } from "react";
import toast from "react-hot-toast";
import { AiOutlineArrowLeft } from "react-icons/ai";
import { BsPlusCircle } from "react-icons/bs";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

import HomeLayout from "../../Layouts/HomeLayout";
import { createNewCourse } from "../../Redux/Slices/CourseSlice";

function CreateCourse() {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const adminData = useSelector((state) => state?.auth?.data);

    const [userInput, setUserInput] = useState({
        title: "",
        category: "",
        instructor: adminData?._id || "",
        description: "",
        image: null,
        price: 499,
        isFree: false,
        isPublished: true,
        previewImage: ""
    });

    useEffect(() => {
        if (adminData?._id && userInput.instructor !== adminData._id) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setUserInput((prev) => ({
                ...prev,
                instructor: adminData._id
            }));
        }
    }, [adminData, userInput.instructor]);

    function handleImageUpload(e) {
        e.preventDefault();
        const uploadedImage = e.target.files[0];
        if(uploadedImage) {
            const fileReader = new FileReader();
            fileReader.readAsDataURL(uploadedImage);
            fileReader.addEventListener("load", function () {
                setUserInput({
                    ...userInput,
                    previewImage: this.result,
                    image: uploadedImage
                })
            })
        }
    }

    function handleUserInput(e) {
        const {name, value, type, checked} = e.target;
        setUserInput({
            ...userInput,
            [name]: type === "checkbox" ? checked : value
        });
    }

    async function onFormSubmit(e) {
        e.preventDefault();

        if(!userInput.title || !userInput.description || !userInput.category || !userInput.image || !userInput.instructor) {
            toast.error("All fields are mandatory");
            return;
        }

        const response = await dispatch(createNewCourse(userInput));
        if(response?.payload?.success) {
            setUserInput({
                title: "",
                category: "",
                instructor: "",
                description: "",
                image: null,
                price: 0,
                isFree: false,
                isPublished: true,
                previewImage: ""
            });
            navigate("/courses");
        }
    }

    return (
        <HomeLayout>
            <div className="flex items-center justify-center min-h-[100vh] bg-gray-950 px-4 py-20">
                <form
                    onSubmit={onFormSubmit}
                    className="flex flex-col justify-center gap-8 rounded-3xl p-10 text-white w-full max-w-[850px] bg-gray-900/40 backdrop-blur-xl border border-white/10 shadow-2xl relative"
                >
                    
                    <button 
                        onClick={() => navigate(-1)}
                        className="absolute top-10 left-10 text-3xl text-yellow-500 hover:text-yellow-400 transition-colors"
                    >
                        <AiOutlineArrowLeft />
                    </button>

                    <div className="text-center space-y-2">
                        <h1 className="text-4xl font-black bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                            Launch New Course
                        </h1>
                        <p className="text-gray-400 font-medium font-sans">Enter detailed information to broadcast your knowledge.</p>
                    </div>

                    <main className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* Left Column: Image & Details */}
                        <div className="space-y-8">
                            <div className="group">
                                <label htmlFor="image_uploads" className="cursor-pointer">
                                    {userInput.previewImage ? (
                                        <div className="relative rounded-2xl overflow-hidden border-2 border-dashed border-gray-700 group-hover:border-yellow-500/50 transition-all">
                                            <img 
                                                className="w-full h-56 object-cover"
                                                src={userInput.previewImage}
                                                alt="Course preview"
                                            />
                                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                <span className="text-xs font-bold uppercase tracking-widest">Change Image</span>
                                            </div>
                                        </div>
                                    ): (
                                        <div className="w-full h-56 flex flex-col items-center justify-center border-2 border-dashed border-gray-800 rounded-2xl bg-gray-800/20 hover:bg-gray-800/40 hover:border-yellow-500/50 transition-all gap-3">
                                            <div className="p-4 bg-yellow-500/10 rounded-full text-yellow-500">
                                                <BsPlusCircle size={30} />
                                            </div>
                                            <h1 className="font-black text-sm uppercase tracking-widest text-gray-400">Upload Thumbnail</h1>
                                        </div>
                                    )}
                                </label>
                                <input 
                                    className="hidden"
                                    type="file"
                                    id="image_uploads"
                                    accept=".jpg, .jpeg, .png"
                                    name="image_uploads"
                                    onChange={handleImageUpload}
                                />
                            </div>

                            <div className="space-y-4">
                                <div className="flex flex-col gap-1">
                                    <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-500 ml-1" htmlFor="title">Course Title</label>
                                    <input
                                        required
                                        type="text"
                                        name="title"
                                        id="title"
                                        placeholder="e.g. Master React in 30 Days"
                                        className="bg-gray-800/50 px-4 py-3 rounded-xl border border-gray-700 focus:border-yellow-500 focus:outline-none transition-all placeholder:text-gray-600 font-medium"
                                        value={userInput.title}
                                        onChange={handleUserInput}
                                    />
                                </div>

                                <div className="flex flex-col gap-1">
                                    <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-500 ml-1" htmlFor="price">Course Price (INR ₹)</label>
                                    <input
                                        required
                                        type="number"
                                        name="price"
                                        id="price"
                                        placeholder="e.g. 499"
                                        disabled={userInput.isFree}
                                        className="bg-gray-800/50 px-4 py-3 rounded-xl border border-gray-700 focus:border-yellow-500 focus:outline-none transition-all placeholder:text-gray-600 font-medium disabled:opacity-50"
                                        value={userInput.isFree ? 0 : userInput.price}
                                        onChange={handleUserInput}
                                    />
                                </div>

                                <label className="flex items-center gap-3 cursor-pointer select-none mt-2">
                                    <input
                                        type="checkbox"
                                        name="isFree"
                                        id="isFree"
                                        checked={userInput.isFree}
                                        onChange={handleUserInput}
                                        className="w-4 h-4 accent-yellow-500 rounded cursor-pointer"
                                    />
                                    <span className="text-sm font-semibold text-gray-300">Mark as Free Course (₹0)</span>
                                </label>
                            </div>
                        </div>

                        {/* Right Column: Descriptions & Meta */}
                        <div className="space-y-6">
                            <div className="flex flex-col gap-1">
                                <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-500 ml-1" htmlFor="instructor">Course Instructor</label>
                                <input
                                    required
                                    type="text"
                                    name="instructor"
                                    id="instructor"
                                    placeholder="Enter instructor name or ID"
                                    readOnly
                                    className="bg-gray-800/30 px-4 py-3 rounded-xl border border-gray-700/50 text-gray-500 focus:outline-none font-medium cursor-not-allowed"
                                    value={userInput.instructor}
                                    onChange={handleUserInput}
                                />
                            </div>

                            <div className="flex flex-col gap-1">
                                <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-500 ml-1" htmlFor="category">Course Category</label>
                                <input
                                    required
                                    type="text"
                                    name="category"
                                    id="category"
                                    placeholder="e.g. Web Development"
                                    className="bg-gray-800/50 px-4 py-3 rounded-xl border border-gray-700 focus:border-yellow-500 focus:outline-none transition-all placeholder:text-gray-600 font-medium"
                                    value={userInput.category}
                                    onChange={handleUserInput}
                                />
                            </div>

                            <div className="flex flex-col gap-1">
                                <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-500 ml-1" htmlFor="description">Course Description</label>
                                <textarea
                                    required
                                    name="description"
                                    id="description"
                                    placeholder="Tell students what they will learn..."
                                    className="bg-gray-800/50 px-4 py-3 rounded-xl border border-gray-700 focus:border-yellow-500 focus:outline-none transition-all h-40 resize-none placeholder:text-gray-600 font-medium"
                                    value={userInput.description}
                                    onChange={handleUserInput}
                                />
                            </div>
                        </div>
                    </main>

                    <button 
                        type="submit" 
                        className="w-full py-4 rounded-xl font-black text-lg uppercase tracking-[0.2em] bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-gray-950 transition-all shadow-[0_0_20px_rgba(234,179,8,0.3)] active:scale-[0.98]"
                    >
                        Create Course
                    </button>
                </form>
            </div>
        </HomeLayout>
    )
}

export default CreateCourse;