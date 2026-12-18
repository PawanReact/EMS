import {useEffect, useState} from "react";
import {useNavigate, useSearchParams} from "react-router-dom";
import {
    getAllEmployees,
    deleteEmployee,
    searchEmployees
} from "../services/employeeService";

function EmployeeList() {

    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchParams, setSearchParams] = useSearchParams();

    const keyword = searchParams.get("search") || "";

    const fetchEmployees = async () => {

        try {

            setLoading(true);
            setError("");

            const response = keyword
                ? await searchEmployees(keyword)
                : await getAllEmployees();

            if (Array.isArray(response.data)) {

                setEmployees(response.data);

            } else {

                setEmployees([]);
                setError("Invalid employee data received.");

            }

        } catch (err) {

            console.error("FETCH ERROR:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load employees."
            );

        } finally {

            setLoading(false);

        }
    };

    useEffect(() => {
        fetchEmployees();
    }, [keyword]);

    const navigate = useNavigate();

    const handleEdit = (id) => {
        navigate(`/employee/edit-employee/${id}`);
    };

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this employee?")) {
            return;
        }

        try {

            await deleteEmployee(id);

            setEmployees(prev =>
                prev.filter(emp => emp.id !== id)
            );

        } catch (err) {

            console.error("DELETE ERROR:", err);
            alert("Failed to delete employee.");

        }
    };

    return (

        <div className="container-fluid">

            <h2>Employee List</h2>

            <div className="card mt-4">

                <div className="card-body">

                    <div className="d-flex justify-content-between align-items-center mb-3">

                        <div>
                            <h5>All Employees</h5>

                            {keyword && (
                                <p className="text-muted mb-0">
                                    Search results for: <strong>{keyword}</strong>
                                </p>
                            )}
                        </div>

                        <div className="d-flex gap-2">

                            {keyword && (
                                <button
                                    className="btn btn-outline-secondary"
                                    onClick={() => setSearchParams({})}
                                >
                                    Clear Search
                                </button>
                            )}

                            <button
                                className="btn btn-primary"
                                onClick={fetchEmployees}
                            >
                                Refresh
                            </button>

                        </div>

                    </div>

                    {loading && (
                        <p>Loading employees...</p>
                    )}

                    {error && (
                        <div className="alert alert-danger">
                            {error}
                        </div>
                    )}

                    {!loading && !error && (

                        <div className="table-responsive">

                            <table className="table table-bordered table-striped">

                                <thead className="table-dark">
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Department</th>
                                    <th>Salary</th>
                                    <th>Joining Date</th>
                                    <th colSpan={3}>Action</th>
                                </tr>
                                </thead>

                                <tbody>

                                {employees.length > 0 ? (

                                    employees.map(emp => (

                                        <tr key={emp.id}>

                                            <td>{emp.id}</td>
                                            <td>{emp.name}</td>
                                            <td>{emp.email}</td>
                                            <td>{emp.phone}</td>
                                            <td>{emp.department}</td>
                                            <td>{emp.salary}</td>
                                            <td>{emp.joiningDate}</td>
                                            <td>
                                            <button className="btn btn-info btn-sm"
                                                    onClick={() => navigate(`/employee/employee-detail/${emp.id}`)}
                                            >View
                                            </button>
                                            </td>
                                            <td>
                                                <button className="btn btn-primary btn-sm"
                                                        onClick={() => handleEdit(emp.id)}>Edit
                                                </button>
                                            </td>
                                            <td>
                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() => handleDelete(emp.id)}
                                                >
                                                    Delete
                                                </button>
                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>
                                        <td colSpan="8" className="text-center">
                                            No Employees Found
                                        </td>
                                    </tr>

                                )}

                                </tbody>

                            </table>

                        </div>

                    )}

                </div>

            </div>

        </div>
    );
}

export default EmployeeList;
