
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

import Sidebar from './components/Sidebar';

import Login from './pages/Login';
import Registration from './pages/Registration';
import Dashboard from './pages/Dashboard';
import Employee from './pages/Employee';
import Department from './pages/Department';
import Attendance from './pages/Attendance';
import Leave from './pages/Leave';
import Payroll from './pages/Payroll';

function AdminLayout() {
    return (
        <div className="d-flex">

            <Sidebar />

            <main
                className="flex-grow-1 p-4"
                style={{ marginLeft: '256px', minWidth: 0 }}
            >
                <Routes>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/employee" element={<Employee />} />
                    <Route path="/department" element={<Department />} />
                    <Route path="/attendance" element={<Attendance />} />
                    <Route path="/leave" element={<Leave />} />
                    <Route path="/payroll" element={<Payroll />} />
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
