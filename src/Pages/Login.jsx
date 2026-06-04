import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';

import { FiLock, FiMail } from 'react-icons/fi';

import HomeLayout from '../Layouts/HomeLayout';
import { login } from '../Redux/Slices/AuthSlice';

function Login() {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [loginData, setLoginData] = useState({
        email: "",
        password: "",
    });

    function handleUserInput(e) {
        const {name, value} = e.target;
        setLoginData({
            ...loginData,
            [name]: value
        })
    }

    async function onLogin(event) {
        event.preventDefault();
        if(!loginData.email || !loginData.password) {
            toast.error("Please fill all the details");
            return;
        }

        const response = await dispatch(login(loginData));
        if(response?.payload?.success) {
            const userRole = response?.payload?.user?.role || response?.payload?.data?.role;
            if (userRole === "ADMIN" || userRole === "admin") {
                navigate("/admin/dashboard");
            } else {
                navigate("/");
            }
        }

        setLoginData({
            email: "",
            password: "",
        });
    }

    return (
        <HomeLayout>
            <div className="relative min-h-[90vh] flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center p-4">
                
                {/* Overlay for glass effect */}
                <div className="absolute inset-0 bg-black/50 backdrop-blur-md z-0 pointer-events-none"></div>

                <div className="flex w-full max-w-[950px] min-h-[550px] bg-white/10 backdrop-blur-lg rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.37)] overflow-hidden border border-white/20 z-10">
                    
                    {/* LEFT SIDE CONFIG: Form */}
                    <div className="w-full md:w-1/2 flex items-center justify-center p-8 lg:p-12 relative">
                        {/* Subtle inner glow */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>
                        
                        <form 
                            noValidate 
                            onSubmit={onLogin} 
                            className="flex flex-col gap-6 text-white w-full max-w-sm relative z-10"
                        >
                            <div className="text-left mb-2">
                                <h1 className="text-4xl font-extrabold mb-2 tracking-tight text-white drop-shadow-lg">
                                    Welcome Back
                                </h1>
                                <p className="text-sm text-gray-300 font-medium">Log in to your account to continue</p>
                            </div>

                            <div className="flex flex-col gap-5">
                                {/* EMAIL INPUT */}
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="email" className="font-semibold text-gray-200 tracking-wide text-sm ml-1">Email Address</label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-yellow-400 transition-colors">
                                            <FiMail size={18} />
                                        </div>
                                        <input 
                                            type="email" 
                                            required
                                            name="email"
                                            id="email"
                                            placeholder="Enter your email.."
                                            className="w-full bg-black/20 px-4 py-3 pl-11 border border-white/10 rounded-xl focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition-all shadow-sm text-white placeholder-gray-400 backdrop-blur-sm"
                                            onChange={handleUserInput}
                                            value={loginData.email}
                                        />
                                    </div>
                                </div>

                                {/* PASSWORD INPUT */}
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="password" className="font-semibold text-gray-200 tracking-wide text-sm ml-1">Password</label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-yellow-400 transition-colors">
                                            <FiLock size={18} />
                                        </div>
                                        <input 
                                            type="password" 
                                            required
                                            name="password"
                                            id="password"
                                            placeholder="Enter your password.."
                                            className="w-full bg-black/20 px-4 py-3 pl-11 border border-white/10 rounded-xl focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition-all shadow-sm text-white placeholder-gray-400 backdrop-blur-sm"
                                            onChange={handleUserInput}
                                            value={loginData.password}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* SUBMIT BUTTON */}
                            <button 
                                type="submit" 
                                className="mt-6 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 active:scale-[0.98] transition-all duration-300 rounded-xl py-3 font-bold text-lg text-gray-900 shadow-[0_0_15px_rgba(234,179,8,0.4)] hover:shadow-[0_0_25px_rgba(234,179,8,0.6)]"
                            >
                                Sign In
                            </button>

                            {/* REDIRECT LINK */}
                            <p className="text-center text-sm text-gray-300 mt-2">
                                Don't have an account?{" "}
                                <Link to="/signup" className="text-yellow-400 hover:text-yellow-300 font-bold transition-colors hover:underline"> 
                                    Sign up instead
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
                             Embark on your learning journey.
                         </h2>
                         <p className="text-gray-300 text-center max-w-sm mb-8 z-10 leading-relaxed drop-shadow">
                             Unlock world-class courses and thousands of hours of premium content, designed just for you.
                         </p>
                         
                         {/* Abstract geometry element */}
                         <div className="w-64 h-64 rounded-full overflow-hidden border-4 border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)] z-10 transition-transform duration-700 hover:scale-105">
                             <img 
                                src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1470&auto=format&fit=crop" 
                                alt="coding" 
                                className="w-full h-full object-cover"
                             />
                         </div>
                    </div>

                </div>
            </div>
        </HomeLayout>
    );
}

export default Login;