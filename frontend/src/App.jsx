
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

import Sidebar from './components/Sidebar';

import Login from './pages/Login';
import Registration from './pages/Registration';
import Dashboard from './pages/Dashboard';
import EmployeeList from './pages/EmployeeList.jsx';
import Department from './pages/Department';
import Attendance from './pages/Attendance';
import Leave from './pages/Leave';
import Payroll from './pages/Payroll';
import AddEmployee from './pages/AddEmployee';
import EditEmployee from "./pages/EditEmployee";
import EmployeeDetail from "./pages/EmployeeDetail.jsx";
import Header from "./components/Header";

function AdminLayout() {
    return (
        <div className="d-flex">

            <Sidebar />

            <main
                className="flex-grow-1 p-4"
                style={{ marginLeft: '256px', minWidth: 0 }}
            >
                <Header />
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/employee-list" element={<EmployeeList />} />
                    <Route path="/department" element={<Department />} />
                    <Route path="/attendance" element={<Attendance />} />
                    <Route path="/leave" element={<Leave />} />
                    <Route path="/payroll" element={<Payroll />} />
                    <Route path="/employee/add-employee" element={<AddEmployee />} />
                    <Route path="/employee/edit-employee/:id" element={<EditEmployee />} />
                    <Route path="/employee/employee-detail/:id" element={<EmployeeDetail />} />
                    <Route path="/attendance" element={<Attendance />}
                    />
                </Routes>
            </main>

        </div>
    );
}

function App() {

    const location = useLocation();

    if (location.pathname === '/login') {
        return <Login />;
    }

    if (location.pathname === '/register') {
        return <Registration />;
    }

    return <AdminLayout />;
}

export default App;
