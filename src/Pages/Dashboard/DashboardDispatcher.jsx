import { useSelector } from "react-redux";
import AdminDashboard from "./AdminDashboard";
import TeacherDashboard from "./TeacherDashboard";
import StudentDashboard from "./StudentDashboard";

function DashboardDispatcher() {
    const { role } = useSelector((state) => state?.auth);
    const userRole = role?.toUpperCase() || "";

    if (userRole === "ADMIN") {
        return <AdminDashboard />;
    } else if (userRole === "TEACHER") {
        return <TeacherDashboard />;
    } else {
        return <StudentDashboard />;
    }
}

export default DashboardDispatcher;
