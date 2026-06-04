import { useState } from "react";
import { toast } from "react-hot-toast";

import axiosInstance from "../Helpers/axiosInstance";
import { isEmail } from "../Helpers/regexMatcher";
import { FiMail, FiMessageSquare, FiTag, FiUser } from "react-icons/fi";
import { useDispatch } from "react-redux";

import HomeLayout from "../Layouts/HomeLayout";
import { submitContactForm } from "../Redux/Slices/ContactSlice";

function Contact() {

    const dispatch = useDispatch();

    const [userInput, setUserInput] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    function handleInputChange(e) {
        const {name, value} = e.target;
        setUserInput({
            ...userInput,
            [name]: value
        })
    } 

    async function onFormSubmit(e) {
        e.preventDefault();
        if(!userInput.email || !userInput.name || !userInput.message || !userInput.subject) {
            toast.error("All fields are mandatory");
            return;
        }

        if(!isEmail(userInput.email)) {
            toast.error("Invalid email");
            return;
        }

        const response = await dispatch(submitContactForm(userInput));
        if(response?.payload?.success) {
            setUserInput({
                name: "",
                email: "",
                subject: "",
                message: "",
            });
        }
    }

    return (
        <HomeLayout>
            <div className="relative min-h-[90vh] flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1596524430615-b46475ddff6e?q=80&w=2560&auto=format&fit=crop')] bg-cover bg-center p-4">
                
                {/* Overlay for glass effect */}
                <div className="absolute inset-0 bg-black/60 backdrop-blur-md z-0 pointer-events-none"></div>

                <div className="flex w-full max-w-[1000px] min-h-[600px] bg-white/10 backdrop-blur-lg rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.37)] overflow-hidden border border-white/20 z-10 my-8">
                    
                    {/* LEFT SIDE CONFIG: Form */}
                    <div className="w-full md:w-1/2 flex items-center justify-center p-6 lg:p-10 relative">
                        {/* Subtle inner glow */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>
                        
                        <form
                            noValidate
                            onSubmit={onFormSubmit}
                            className="flex flex-col gap-4 text-white w-full max-w-sm relative z-10"
                        >
                            <div className="text-left mb-4">
                                <h1 className="text-4xl font-extrabold mb-2 tracking-tight text-white drop-shadow-lg">
                                    Get in Touch
                                </h1>
                                <p className="text-sm text-gray-300 font-medium">We'd love to hear from you. Reach out to us anytime.</p>
                            </div>

                            <div className="flex flex-col gap-4">
                                {/* NAME */}
                                <div className="flex flex-col gap-1">
                                    <label htmlFor="name" className="font-semibold text-gray-200 text-xs ml-1 tracking-wide">Name</label>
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
                                            onChange={handleInputChange}
                                            value={userInput.name}
                                        />
                                    </div>
                                </div>

                                {/* EMAIL */}
                                <div className="flex flex-col gap-1">
                                    <label htmlFor="email" className="font-semibold text-gray-200 text-xs ml-1 tracking-wide">Email</label>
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
                                            onChange={handleInputChange}
                                            value={userInput.email}
                                        />
                                    </div>
                                </div>

                                {/* SUBJECT */}
                                <div className="flex flex-col gap-1">
                                    <label htmlFor="subject" className="font-semibold text-gray-200 text-xs ml-1 tracking-wide">Subject</label>
                                    <div className="relative group/input">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within/input:text-yellow-400 transition-colors">
                                            <FiTag size={16} />
                                        </div>
                                        <input
                                            type="text"
                                            required
                                            name="subject"
                                            id="subject"
                                            placeholder="Enter subject.."
                                            className="w-full bg-black/20 px-3 py-2.5 pl-9 border border-white/10 rounded-xl focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition-all shadow-sm text-sm text-white placeholder-gray-400 backdrop-blur-sm"
                                            onChange={handleInputChange}
                                            value={userInput.subject}
                                        />
                                    </div>
                                </div>

                                {/* MESSAGE */}
                                <div className="flex flex-col gap-1">
                                    <label htmlFor="message" className="font-semibold text-gray-200 text-xs ml-1 tracking-wide">Message</label>
                                    <div className="relative group/input">
                                        <div className="absolute top-3 left-0 pl-3 flex pointer-events-none text-gray-400 group-focus-within/input:text-yellow-400 transition-colors">
                                            <FiMessageSquare size={16} />
                                        </div>
                                        <textarea
                                            required
                                            name="message"
                                            id="message"
                                            placeholder="How can we help you?.."
                                            className="w-full bg-black/20 px-3 py-3 pl-9 border border-white/10 rounded-xl focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition-all shadow-sm text-sm text-white placeholder-gray-400 backdrop-blur-sm resize-none h-32"
                                            onChange={handleInputChange}
                                            value={userInput.message}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* BUTTON */}
                            <button
                                type="submit"
                                className="mt-4 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 active:scale-[0.98] transition-all duration-300 rounded-xl py-3 font-bold text-base text-gray-900 shadow-[0_0_15px_rgba(234,179,8,0.4)] hover:shadow-[0_0_25px_rgba(234,179,8,0.6)]"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>

                    {/* RIGHT SIDE / ARTWORK */}
                    <div className="w-1/2 hidden md:flex flex-col justify-center items-center bg-black/30 backdrop-blur-md relative overflow-hidden border-l border-white/10 p-12">
                         {/* Decorative Floating Circle */}
                         <div className="absolute top-1/4 right-1/4 w-48 h-48 bg-yellow-400/20 rounded-full blur-3xl pointer-events-none"></div>
                         <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none"></div>
                         
                         <h2 className="text-3xl font-bold text-white mb-6 text-center z-10 drop-shadow-md">
                             We're here to help.
                         </h2>
                         <p className="text-gray-300 text-center max-w-sm mb-8 z-10 leading-relaxed drop-shadow">
                             Have questions about our courses, pricing, or something else? Our team is standing by to provide the support you need.
                         </p>
                         
                         {/* Image */}
                         <div className="w-64 h-64 rounded-full overflow-hidden border-4 border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)] z-10 transition-transform duration-700 hover:scale-105">
                             <img 
                                src="https://images.unsplash.com/photo-1543269664-7eef42226a21?q=80&w=1470&auto=format&fit=crop" 
                                alt="support team" 
                                className="w-full h-full object-cover"
                             />
                         </div>
                    </div>

                </div>
            </div>
        </HomeLayout>
    );
}

export default Contact;