
import {
    Routes,
    Route,
    Navigate,
    Outlet
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Registration from "./pages/Registration";
import Dashboard from "./pages/Dashboard";
import EmployeeList from "./pages/EmployeeList.jsx";
import Department from "./pages/Department";
import Attendance from "./pages/Attendance";
import Leave from "./pages/Leave";
import Payroll from "./pages/Payroll";
import AddEmployee from "./pages/AddEmployee";
import EditEmployee from "./pages/EditEmployee";
import EmployeeDetail from "./pages/EmployeeDetail.jsx";


function AdminLayout() {

    return (

        <div className="d-flex">

            <Sidebar />

            <main
                className="flex-grow-1 p-4"
                style={{
                    marginLeft: "256px",
                    minWidth: 0
                }}
            >

                <Header />

                <Outlet />

            </main>

        </div>
    );
}


function App() {

    return (

        <Routes>

            {/* Public Routes */}

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/register"
                element={<Registration />}
            />


            {/* Protected Routes */}

            <Route element={<ProtectedRoute />}>

                <Route element={<AdminLayout />}>

                    {/* Dashboard */}

                    <Route
                        path="/"
                        element={<Navigate to="/dashboard" replace />}
                    />

                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />

                    {/* Employee Management */}

                    <Route
                        path="/employee-list"
                        element={<EmployeeList />}
                    />

                    <Route
                        path="/department"
                        element={<Department />}
                    />

                    <Route
                        path="/attendance"
                        element={<Attendance />}
                    />

                    <Route
                        path="/leave"
                        element={<Leave />}
                    />

                    <Route
                        path="/payroll"
                        element={<Payroll />}
                    />

                    <Route
                        path="/employee/add-employee"
                        element={<AddEmployee />}
                    />

                    <Route
                        path="/employee/edit-employee/:id"
                        element={<EditEmployee />}
                    />

                    <Route
                        path="/employee/employee-detail/:id"
                        element={<EmployeeDetail />}
                    />

                </Route>

            </Route>


            {/* Unknown URL */}

            <Route
                path="*"
                element={<Navigate to="/login" replace />}
            />

        </Routes>
    );
}

export default App;
