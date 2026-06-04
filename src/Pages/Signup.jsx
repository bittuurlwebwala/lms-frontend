import { useState } from "react";
import { toast } from "react-hot-toast";
import { BsPersonCircle } from "react-icons/bs";
import { FiLock, FiMail, FiUser, FiShield } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import { isEmail, isValidPassword } from "../Helpers/regexMatcher";
import HomeLayout from "../Layouts/HomeLayout";
import { createAccount } from "../Redux/Slices/AuthSlice";

function Signup() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [previewImage, setPreviewImage] = useState("");

  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    password: "",
    avatar: "",
    role: "student",
  });

  function handleUserInput(e) {
    const { name, value } = e.target;
    setSignupData({
      ...signupData,
      [name]: value,
    });
  }

  function getImage(event) {
    event.preventDefault();
    // getting the image
    const uploadedImage = event.target.files[0];

    if (uploadedImage) {
      setSignupData({
        ...signupData,
        avatar: uploadedImage,
      });
      const fileReader = new FileReader();
      fileReader.readAsDataURL(uploadedImage);
      fileReader.addEventListener("load", function () {
        setPreviewImage(this.result);
      });
    }
  }

  async function createNewAccount(event) {
    event.preventDefault();
    // if (
    //   !signupData.email ||
    //   !signupData.password ||
    //   !signupData.fullName ||
    //   !signupData.avatar
    // ) {
    //   toast.error("Please fill all the details");
    //   return;
    // }

    // checking name field length
    // if (signupData.fullName.length < 5) {
    //   toast.error("Name should be atleast of 5 characters");
    //   return;
    // }
    // checking valid email
    // if (!isEmail(signupData.email)) {
    //   toast.error("Invalid email id");
    //   return;
    // }
    // checking password validation
    // if (!isValidPassword(signupData.password)) {
    //   toast.error(
    //     "Password should be 6 - 16 character long with atleast a number and special character",
    //   );
    //   return;
    // }

    const formData = new FormData();
    formData.append("name", signupData.name);
    formData.append("email", signupData.email);
    formData.append("password", signupData.password);
    formData.append("role", signupData.role);
    formData.append("image", signupData.avatar);

    // dispatch create account action
    const response = await dispatch(createAccount(formData));
    if (response?.payload?.success) navigate("/");

    setSignupData({
      name: "",
      email: "",
      password: "",
      avatar: "",
      role: "student",
    });
    setPreviewImage("");
  }

  return (
        <HomeLayout>
            <div className="relative min-h-[90vh] flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center p-4">
                
                {/* Overlay for glass effect */}
                <div className="absolute inset-0 bg-black/50 backdrop-blur-md z-0 pointer-events-none"></div>

                <div className="flex w-full max-w-[1000px] min-h-[600px] bg-white/10 backdrop-blur-lg rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.37)] overflow-hidden border border-white/20 z-10 my-8">
                    
                    {/* LEFT SIDE CONFIG: Form */}
                    <div className="w-full md:w-1/2 flex items-center justify-center p-6 lg:p-10 relative">
                        {/* Subtle inner glow */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>
                        
                        <form
                            noValidate
                            onSubmit={createNewAccount}
                            className="flex flex-col gap-4 text-white w-full max-w-sm relative z-10"
                        >
                            <div className="text-left mb-2">
                                <h1 className="text-4xl font-extrabold mb-1 tracking-tight text-white drop-shadow-lg">
                                    Create Account
                                </h1>
                                <p className="text-sm text-gray-300 font-medium">Join us to start your learning journey</p>
                            </div>

                            {/* IMAGE UPLOAD */}
                            <label htmlFor="image_uploads" className="cursor-pointer mx-auto relative group">
                                {previewImage ? (
                                    <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-yellow-400 shadow-[0_0_15px_rgba(234,179,8,0.5)] group-hover:scale-105 transition-all">
                                        <img className="w-full h-full object-cover" src={previewImage} />
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                            <span className="text-xs font-semibold text-white">Change</span>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="relative w-24 h-24 rounded-full border-2 border-dashed border-gray-400 flex items-center justify-center bg-black/20 group-hover:bg-black/40 group-hover:border-yellow-400 transition-all shadow-sm">
                                        <BsPersonCircle className="w-12 h-12 text-gray-400 group-hover:text-yellow-400 transition-colors" />
                                        <div className="absolute bottom-[-24px] left-1/2 transform -translate-x-1/2 text-xs text-gray-400 group-hover:text-yellow-400 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity font-medium">
                                            Upload Avatar
                                        </div>
                                    </div>
                                )}
                            </label>

                            <input
                                onChange={getImage}
                                className="hidden"
                                type="file"
                                name="image_uploads"
                                id="image_uploads"
                                accept=".jpg, .jpeg, .png, .svg"
                            />

                            <div className="flex flex-col gap-3 mt-4">
                                {/* NAME */}
                                <div className="flex flex-col gap-1">
                                    <label htmlFor="fullName" className="font-semibold text-gray-200 text-xs ml-1 tracking-wide">Name</label>
                                    <div className="relative group/input">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within/input:text-yellow-400 transition-colors">
                                            <FiUser size={16} />
                                        </div>
                                        <input
                                            type="text"
                                            required
                                            name="name"
                                            id="name"
                                            placeholder="Enter your name.."
                                            className="w-full bg-black/20 px-3 py-2.5 pl-9 border border-white/10 rounded-xl focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition-all shadow-sm text-sm text-white placeholder-gray-400 backdrop-blur-sm"
                                            onChange={handleUserInput}
                                            value={signupData.name}
                                        />
                                    </div>
                                </div>

                                {/* EMAIL */}
                                <div className="flex flex-col gap-1">
                                    <label htmlFor="email" className="font-semibold text-gray-200 text-xs ml-1 tracking-wide">Email Address</label>
                                    <div className="relative group/input">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within/input:text-yellow-400 transition-colors">
                                            <FiMail size={16} />
                                        </div>
                                        <input
                                            type="email"
                                            required
                                            name="email"
                                            id="email"
                                            placeholder="Enter your email.."
                                            className="w-full bg-black/20 px-3 py-2.5 pl-9 border border-white/10 rounded-xl focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition-all shadow-sm text-sm text-white placeholder-gray-400 backdrop-blur-sm"
                                            onChange={handleUserInput}
                                            value={signupData.email}
                                        />
                                    </div>
                                </div>

                                {/* PASSWORD */}
                                <div className="flex flex-col gap-1">
                                    <label htmlFor="password" className="font-semibold text-gray-200 text-xs ml-1 tracking-wide">Password</label>
                                    <div className="relative group/input">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within/input:text-yellow-400 transition-colors">
                                            <FiLock size={16} />
                                        </div>
                                        <input
                                            type="password"
                                            required
                                            name="password"
                                            id="password"
                                            placeholder="Create a password.."
                                            className="w-full bg-black/20 px-3 py-2.5 pl-9 border border-white/10 rounded-xl focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition-all shadow-sm text-sm text-white placeholder-gray-400 backdrop-blur-sm"
                                            onChange={handleUserInput}
                                            value={signupData.password}
                                        />
                                    </div>
                                </div>

                                {/* ROLE */}
                                <div className="flex flex-col gap-1">
                                    <label htmlFor="role" className="font-semibold text-gray-200 text-xs ml-1 tracking-wide">Role</label>
                                    <div className="relative group/input">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within/input:text-yellow-400 transition-colors">
                                            <FiShield size={16} />
                                        </div>
                                        <select
                                            name="role"
                                            id="role"
                                            className="w-full bg-black/20 px-3 py-2.5 pl-9 border border-white/10 rounded-xl focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition-all shadow-sm text-sm text-white backdrop-blur-sm appearance-none cursor-pointer"
                                            onChange={handleUserInput}
                                            value={signupData.role}
                                        >
                                            
                                          <option value="admin" className="bg-gray-800 text-white">ADMIN</option>
                                          <option value="student" className="bg-gray-800 text-white">STUDENT</option>
                                          <option value="teacher" className="bg-gray-800 text-white">TEACHER</option> 
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* BUTTON */}
                            <button
                                type="submit"
                                className="mt-3 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 active:scale-[0.98] transition-all duration-300 rounded-xl py-3 font-bold text-base text-gray-900 shadow-[0_0_15px_rgba(234,179,8,0.4)] hover:shadow-[0_0_25px_rgba(234,179,8,0.6)]"
                            >
                                Create Account
                            </button>

                            {/* LOGIN LINK */}
                            <p className="text-center text-sm text-gray-300 mt-1">
                                Already have an account?{" "}
                                <Link to="/login" className="text-yellow-400 hover:text-yellow-300 font-bold transition-colors hover:underline">
                                    Sign In
                                </Link>
                            </p>
                        </form>
                    </div>

                    {/* RIGHT SIDE / ARTWORK */}
                    <div className="w-1/2 hidden md:flex flex-col justify-center items-center bg-black/30 backdrop-blur-md relative overflow-hidden border-l border-white/10 p-12">
                         {/* Decorative Floating Circle */}
                         <div className="absolute top-1/4 right-1/4 w-48 h-48 bg-yellow-400/20 rounded-full blur-3xl pointer-events-none"></div>
                         <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl pointer-events-none"></div>
                         
                         <h2 className="text-3xl font-bold text-white mb-6 text-center z-10 drop-shadow-md">
                             Level Up Your Skills.
                         </h2>
                         <p className="text-gray-300 text-center max-w-sm mb-8 z-10 leading-relaxed drop-shadow">
                             Join our vibrant community of learners and mentors. Discover new passions, fast-track your career, and build something amazing today.
                         </p>
                         
                         {/* Abstract geometry element */}
                         <div className="w-64 h-64 rounded-full overflow-hidden border-4 border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)] z-10 transition-transform duration-700 hover:scale-105">
                             <img 
                                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1470&auto=format&fit=crop" 
                                alt="community" 
                                className="w-full h-full object-cover"
                             />
                         </div>
                    </div>

                </div>
            </div>
        </HomeLayout>
  );
}

export default Signup;
