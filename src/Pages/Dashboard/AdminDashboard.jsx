import { ArcElement, BarElement, CategoryScale, Chart as ChartJS, Legend, LinearScale, Title, Tooltip } from "chart.js";
import { useEffect } from "react";
import { Bar, Pie } from "react-chartjs-2";
import { BsCollectionPlayFill, BsTrash, BsPlusCircle } from "react-icons/bs";
import { FaUsers, FaUserCheck } from "react-icons/fa";
import { GiMoneyStack } from "react-icons/gi";
import { MdOutlineAnalytics } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import HomeLayout from "../../Layouts/HomeLayout";
import { deleteCourse, getAllCourses } from "../../Redux/Slices/CourseSlice";
import { getPaymentRecord } from "../../Redux/Slices/RazorpaySlice";
import { getStatsData } from "../../Redux/Slices/StatSlice";
ChartJS.register(ArcElement, BarElement, CategoryScale, Legend, LinearScale, Title, Tooltip);

function AdminDashboard() {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    const { allUsersCount, subscribedCount } = useSelector((state) => state.stat);

    const { allPayments, monthlySalesRecord } = useSelector((state) => state.razorpay);


    const userData = {
        labels: ["Registered User", "Enrolled User"],
        fontColor: "white",
        datasets: [
            {
                label: "User Details",
                data: [allUsersCount, subscribedCount],
                backgroundColor: ["yellow", "green"],
                borderWidth: 1,
                borderColor: ["yellow","green"]
            },
        ]
    };

    const salesData = {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        fontColor: "white",
        datasets: [
            {
                label: "Sales / Month",
                data: monthlySalesRecord,
                backgroundColor: ["red"],
                borderColor: ["white"],
                borderWidth: 2
            }

        ]
    }

    const myCourses = useSelector((state) => state?.course?.courseData);

    async function onCourseDelete(id) {
        if(window.confirm("Are you sure you want to delete the course ? ")) {
            const res = await dispatch(deleteCourse(id));
            if(res?.payload?.success) {
                await dispatch(getAllCourses());
            }
        }
    }


    useEffect(() => {
        (
            async () => {
                await dispatch(getAllCourses());
                await dispatch(getStatsData());
                await dispatch(getPaymentRecord())
            }
        )()
    }, [])

    return (
        <HomeLayout>
            <div className="min-h-[90vh] py-10 px-6 lg:px-20 bg-gray-950 text-white font-sans">
                <div className="max-w-7xl mx-auto space-y-12">
                    
                    {/* Header Section */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gray-800/50 pb-8">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                                Admin Console
                            </h1>
                            <p className="text-gray-400 mt-2 font-medium">Manage your institution, courses, and sales metrics.</p>
                        </div>
                        <button
                            onClick={() => navigate("/course/create")}
                            className="flex items-center gap-2 px-6 py-3.5 bg-yellow-500 hover:bg-yellow-400 text-gray-950 font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(234,179,8,0.3)] active:scale-95"
                        >
                            <BsPlusCircle size={20} />
                            Create New Course
                        </button>
                    </div>

                    {/* Stats Cards Grid - Premium Glassy Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { label: "Total Users", value: allUsersCount || 0, icon: FaUsers, color: "text-yellow-500", bg: "bg-yellow-500/10", border: "hover:border-yellow-500/30" },
                            { label: "Subscribed", value: subscribedCount || 0, icon: FaUserCheck, color: "text-green-500", bg: "bg-green-500/10", border: "hover:border-green-500/30" },
                            { label: "Total Sales", value: allPayments?.count || 0, icon: MdOutlineAnalytics, color: "text-blue-500", bg: "bg-blue-500/10", border: "hover:border-blue-500/30" },
                            { label: "Revenue", value: allPayments?.totalAmount ? `₹${allPayments.totalAmount}` : `₹${(allPayments?.count || 0) * (allPayments?.averageAmount || 199)}`, icon: GiMoneyStack, color: "text-purple-500", bg: "bg-purple-500/10", border: "hover:border-purple-500/30" }
                        ].map((stat, i) => (
                            <div key={i} className={`bg-gray-900/40 backdrop-blur-md border border-gray-800 p-6 rounded-2xl flex items-center justify-between transition-all duration-300 ${stat.border}`}>
                                <div>
                                    <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em]">{stat.label}</p>
                                    <h3 className="text-3xl font-black mt-1">{stat.value}</h3>
                                </div>
                                <div className={`p-4 ${stat.bg} rounded-2xl ${stat.color}`}>
                                    <stat.icon size={32} />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Charts Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="bg-gray-900/30 border border-gray-800 p-8 rounded-3xl backdrop-blur-sm shadow-inner">
                            <h2 className="text-xl font-bold mb-10 flex items-center gap-3">
                                <span className="w-1.5 h-6 bg-yellow-500 rounded-full"></span>
                                User Distribution
                            </h2>
                            <div className="h-72 flex items-center justify-center">
                                <Pie data={userData} options={{ responsive: true, maintainAspectRatio: false }} />
                            </div>
                        </div>

                        <div className="bg-gray-900/30 border border-gray-800 p-8 rounded-3xl backdrop-blur-sm shadow-inner">
                            <h2 className="text-xl font-bold mb-10 flex items-center gap-3">
                                <span className="w-1.5 h-6 bg-orange-500 rounded-full"></span>
                                Monthly Revenue Analytics
                            </h2>
                            <div className="h-72">
                                <Bar data={salesData} options={{ responsive: true, maintainAspectRatio: false }} />
                            </div>
                        </div>
                    </div>

                    {/* Courses Table Section */}
                    <div className="bg-gray-900/40 border border-gray-800 rounded-3xl overflow-hidden backdrop-blur-sm">
                        <div className="p-8 border-b border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4">
                            <h2 className="text-2xl font-black tracking-tight">Course Inventory</h2>
                            <div className="bg-gray-800/80 px-4 py-1.5 rounded-full border border-gray-700">
                                <span className="text-yellow-500 font-bold text-sm">{myCourses?.length || 0}</span>
                                <span className="text-gray-400 font-bold text-[10px] uppercase ml-2 tracking-widest">Active Courses</span>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-gray-800/20 text-gray-400 uppercase text-[10px] font-black tracking-[0.2em]">
                                        <th className="px-8 py-5 border-b border-gray-800">#</th>
                                        <th className="px-8 py-5 border-b border-gray-800">Course Detail</th>
                                        <th className="px-8 py-5 border-b border-gray-800">Category</th>
                                        <th className="px-8 py-5 border-b border-gray-800">Instructor</th>
                                        <th className="px-8 py-5 border-b border-gray-800">Lectures</th>
                                        <th className="px-8 py-5 border-b border-gray-800 text-center">Control</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-800/50">
                                    {(myCourses || []).map((course, idx) => (
                                        <tr key={course._id} className="hover:bg-gray-800/20 transition-all duration-300 group">
                                            <td className="px-8 py-6 text-gray-500 font-bold font-mono">{idx + 1}</td>
                                            <td className="px-8 py-6 min-w-[200px]">
                                                <div className="font-black text-yellow-500/90 text-lg group-hover:text-yellow-400 transition-colors">
                                                    {course?.title}
                                                </div>
                                                <div className="text-[11px] text-gray-500 line-clamp-1 mt-1 font-medium italic">
                                                    {course?.description?.substring(0, 50)}...
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <span className="bg-gray-800/50 text-gray-300 px-3 py-1 rounded-md text-xs font-bold border border-gray-700/50">
                                                    {course?.category}
                                                </span>
                                            </td>
                                            <td className="px-8 py-6 text-gray-400 font-medium">{course?.createdBy}</td>
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center text-xs font-black text-gray-300 border border-gray-700">
                                                        {course?.numberOfLectures}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="flex items-center justify-center gap-3">
                                                    <button
                                                        onClick={() => navigate("/course/displaylectures", { state: { ...course } })}
                                                        className="p-2.5 bg-green-500/10 text-green-500 hover:bg-green-500 hover:text-white rounded-xl transition-all shadow-lg hover:shadow-green-500/20 active:scale-90"
                                                        title="Launch Player"
                                                    >
                                                        <BsCollectionPlayFill size={20} />
                                                    </button>
                                                    <button
                                                        onClick={() => onCourseDelete(course?._id)}
                                                        className="p-2.5 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-xl transition-all shadow-lg hover:shadow-red-500/20 active:scale-90"
                                                        title="Delete Course"
                                                    >
                                                        <BsTrash size={20} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {(!myCourses || myCourses.length === 0) && (
                                <div className="py-24 text-center">
                                    <div className="text-gray-600 font-black uppercase tracking-widest text-sm italic">
                                        No active courses found in inventory
                                    </div>
                                    <button 
                                        onClick={() => navigate("/course/create")}
                                        className="mt-4 text-yellow-500 hover:text-yellow-400 font-bold text-xs underline underline-offset-4"
                                    >
                                        Click here to add your first course
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </HomeLayout>
    );
}

export default AdminDashboard;