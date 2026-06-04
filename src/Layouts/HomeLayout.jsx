import {AiFillCloseCircle} from 'react-icons/ai';
import {FiMenu} from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';

import Footer from '../Components/Footer';
import { logout } from '../Redux/Slices/AuthSlice';
import { BASE_URL } from '../Constants/endpoints';
function HomeLayout({ children }) {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    // for checking if user is logged in
    const isLoggedIn = useSelector((state) => state?.auth?.isLoggedIn);

    // for displaying the options acc to role
    const role = useSelector((state) => state?.auth?.role);
    const userData = useSelector((state) => state?.auth?.data);

    const imageUrl = typeof userData?.image === 'object' ? userData?.image?.secure_url : userData?.image;
    const imageSrc = imageUrl?.startsWith('/') ? `${BASE_URL.replace('/api', '')}${imageUrl}` : imageUrl;

    function changeWidth() {
        const drawerSide = document.getElementsByClassName("drawer-side");
        drawerSide[0].style.width = 'auto';
    }

    function hideDrawer() {
        const element = document.getElementsByClassName("drawer-toggle");
        element[0].checked = false;

        const drawerSide = document.getElementsByClassName("drawer-side");
        drawerSide[0].style.width = '0';
    }

    async function handleLogout(e) {
        e.preventDefault();

        const res = await dispatch(logout());
        if(res?.payload?.success)
        navigate("/");
    }

    return (
        <div className="min-h-[90vh] flex flex-col bg-gray-900">
            {/* Top Navbar for medium and larger screens */}
            <nav className="hidden md:flex items-center justify-between px-8 py-4 bg-gray-900/95 backdrop-blur-xl border-b border-gray-700/50 sticky top-0 z-50 shadow-md">
                <div className="text-3xl font-extrabold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent transform hover:scale-105 transition-transform tracking-tight">
                    <Link to="/">LMS EDU</Link>
                </div>
                
                <div className="flex items-center gap-6 font-semibold text-gray-300">
                    <Link to="/" className="hover:text-yellow-400 transition-colors">Home</Link>
                    <Link to="/courses" className="hover:text-yellow-400 transition-colors">All Courses</Link>
                    <Link to="/about" className="hover:text-yellow-400 transition-colors">About Us</Link>
                    <Link to="/contact" className="hover:text-yellow-400 transition-colors">Contact</Link>
                    
                    {isLoggedIn && role === 'ADMIN' && (
                        <>
                            <Link to="/admin/dashboard" className="hover:text-yellow-400 transition-colors">Dashboard</Link>
                            <Link to="/course/create" className="hover:text-yellow-400 transition-colors">Create Course</Link>
                        </>
                    )}
                </div>

                <div className="flex items-center gap-4">
                    {!isLoggedIn ? (
                        <>
                            <Link to="/login">
                                <button className="px-5 py-2.5 rounded-lg border border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/10 font-bold transition-all shadow-sm">
                                    Login
                                </button>
                            </Link>
                            <Link to="/signup">
                                <button className="px-5 py-2.5 rounded-lg bg-yellow-500 text-gray-900 hover:bg-yellow-400 font-bold shadow-lg shadow-yellow-500/20 active:scale-95 transition-all">
                                    Sign Up
                                </button>
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link to="/user/profile" className="flex items-center">
                                <button className="flex items-center gap-2 px-2  text-yellow-400 hover:bg-yellow-500/10 font-bold transition-all shadow-sm">
                                    <img 
                                        src={imageSrc} 
                                        alt="profile" 
                                        className="w-10 h-10 rounded-full border border-yellow-500/20 object-cover"
                                        onError={(e) => {
                                            e.target.src = "https://cdn-icons-png.flaticon.com/512/149/149071.png";
                                        }}
                                    />
                                    <span className="pr-2 hidden lg:inline">Profile</span>
                                </button>
                            </Link>
                            <button onClick={handleLogout} className="px-5 py-2.5 rounded-lg bg-yellow-500 text-gray-900 hover:bg-yellow-400 font-bold shadow-lg shadow-yellow-500/20 active:scale-95 transition-all">
                                Logout
                            </button>
                        </>
                    )}
                </div>
            </nav>

            {/* Sidebar drawer for mobile screens */}
            <div className="drawer md:hidden absolute left-0 z-50 w-fit">
                <input className="drawer-toggle" id="my-drawer" type="checkbox" />
                <div className="drawer-content">
                    <label htmlFor="my-drawer" className="cursor-pointer relative">
                        <FiMenu 
                            onClick={changeWidth}
                            size={"32px"}
                            className="font-bold text-white m-4 drop-shadow-md hover:text-yellow-400 transition-colors"
                        />
                    </label>
                </div>
                <div className="drawer-side w-0">
                    <label htmlFor="my-drawer" className="drawer-overlay" onClick={hideDrawer}>
                    </label>
                    <ul className="menu p-4 w-64 h-[100%] bg-gray-900/95 backdrop-blur-3xl border-r border-gray-700/50 text-base-content relative shadow-2xl flex flex-col">
                        <li className="w-fit absolute right-2 top-2 z-50">
                            <button onClick={hideDrawer} className="text-gray-400 hover:text-white transition-colors p-1 bg-transparent">
                                <AiFillCloseCircle size={26} />
                            </button>
                        </li>
                        
                        <div className="text-center font-extrabold text-2xl bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent mb-6 mt-4 pb-4 border-b border-gray-700/50">
                            LMS EDU
                        </div>

                        <div className="flex flex-col gap-2 overflow-y-auto">
                            <li className="text-gray-200 font-medium hover:text-yellow-400"><Link onClick={hideDrawer} to="/">Home</Link></li>
                            
                            {isLoggedIn && role === 'ADMIN' && (
                                <>
                                    <li className="text-gray-200 font-medium hover:text-yellow-400"><Link onClick={hideDrawer} to="/admin/dashboard">Admin DashBoard</Link></li>
                                    <li className="text-gray-200 font-medium hover:text-yellow-400"><Link onClick={hideDrawer} to="/course/create">Create new course</Link></li>
                                </>
                            )}

                            <li className="text-gray-200 font-medium hover:text-yellow-400"><Link onClick={hideDrawer} to="/courses">All Courses</Link></li>
                            <li className="text-gray-200 font-medium hover:text-yellow-400"><Link onClick={hideDrawer} to="/contact">Contact Us</Link></li>
                            <li className="text-gray-200 font-medium hover:text-yellow-400"><Link onClick={hideDrawer} to="/about">About Us</Link></li>
                        </div>

                        <div className="flex-grow"></div>

                        <div className="pt-6 mt-6 border-t border-gray-700/50">
                            {!isLoggedIn ? (
                                <div className="flex flex-col gap-3 w-full">
                                    <Link onClick={hideDrawer} to="/login" className="w-full">
                                        <button className='w-full px-4 py-2.5 border border-yellow-500/50 text-yellow-400 rounded-lg hover:bg-yellow-500/10 font-bold transition-all text-center'>
                                            Login
                                        </button>
                                    </Link>
                                    <Link onClick={hideDrawer} to="/signup" className="w-full">
                                        <button className='w-full px-4 py-2.5 bg-yellow-500 text-gray-900 rounded-lg hover:bg-yellow-400 font-bold transition-all text-center'>
                                            Signup
                                        </button>
                                    </Link>
                                </div>
                            ) : (
                                <div className="flex flex-col gap-3 w-full">
                                    <Link onClick={hideDrawer} to="/user/profile" className="w-full">
                                        <button className='w-full flex items-center justify-center gap-3 px-4 py-2 border border-yellow-500/50 text-yellow-400 rounded-lg hover:bg-yellow-500/10 font-bold transition-all text-center'>
                                            <img 
                                                src={imageSrc} 
                                                alt="profile" 
                                                className="w-10 h-10 rounded-full border border-yellow-500/20 object-cover"
                                                onError={(e) => {
                                                    e.target.src = "https://cdn-icons-png.flaticon.com/512/149/149071.png";
                                                }}
                                            />
                                            <span>Profile</span>
                                        </button>
                                    </Link>
                                    <button onClick={(e) => {hideDrawer(); handleLogout(e);}} className="w-full px-4 py-2.5 bg-yellow-500 text-gray-900 rounded-lg hover:bg-yellow-400 font-bold transition-all text-center">
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    </ul>
                </div>
            </div>

            <main className="flex-grow w-full relative">
                { children }
            </main>

            <Footer />
        </div>
    );
}

export default HomeLayout;