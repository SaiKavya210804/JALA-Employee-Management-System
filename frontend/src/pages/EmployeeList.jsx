
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    getEmployees,
    deleteEmployee
} from "../services/employeeService";

function EmployeeList() {
    const navigate = useNavigate();

    const [employees, setEmployees] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch employees from the backend
    const fetchEmployees = useCallback(async () => {
        try {
            const data = await getEmployees(search);
            setEmployees(data);
            setError("");
        } catch (err) {
            setError(
                "Unable to load employees. Please check the backend."
            );
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [search]);

    // Load employees whenever the search value changes
    useEffect(() => {
        let ignore = false;

        const loadEmployees = async () => {
            try {
                const data = await getEmployees(search);

                if (!ignore) {
                    setEmployees(data);
                    setError("");
                }
            } catch (err) {
                if (!ignore) {
                    setError(
                        "Unable to load employees. Please check the backend."
                    );
                    console.error(err);
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        loadEmployees();

        return () => {
            ignore = true;
        };
    }, [search]);

    // Delete an employee after confirmation
    const handleDelete = async (employeeId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this employee?"
        );

        if (!confirmed) return;

        try {
            await deleteEmployee(employeeId);
            alert("Employee deleted successfully!");
            await fetchEmployees();
        } catch (err) {
            alert("Unable to delete employee.");
            console.error(err);
        }
    };

    // Navigate to the selected employee's edit page
    const handleEdit = (employeeId) => {
        navigate(`/edit-employee/${employeeId}`);
    };

    return (
        <div className="employee-page">

            {/* Page heading */}
            <h1>Employee Management</h1>
            <p>View and manage employee records.</p>

            {/* Employee search */}
            <div className="employee-toolbar">
                <input
                    type="text"
                    placeholder="Search by name, email or mobile..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {/* Loading and error messages */}
            {loading && <p>Loading employees...</p>}

            {error && (
                <p className="error-message">{error}</p>
            )}

            {/* Employee records table */}
            {!loading && !error && (
                <>
                    <p>Total Employees: {employees.length}</p>

                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Mobile Number</th>
                                    <th>Email</th>
                                    <th>Gender</th>
                                    <th>Date of Birth</th>
                                    <th>Country</th>
                                    <th>City</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {employees.length > 0 ? (
                                    employees.map((employee) => (
                                        <tr key={employee.employee_id}>
                                            <td>
                                                {employee.first_name}{" "}
                                                {employee.last_name}
                                            </td>

                                            <td>
                                                {employee.mobile_number}
                                            </td>

                                            <td>{employee.email}</td>

                                            <td>{employee.gender}</td>

                                            <td>
                                                {employee.date_of_birth}
                                            </td>

                                            <td>{employee.country}</td>

                                            <td>{employee.city}</td>

                                            {/* Edit and Delete actions */}
                                            <td>
                                                <button
                                                    className="edit-button"
                                                    onClick={() =>
                                                        handleEdit(
                                                            employee.employee_id
                                                        )
                                                    }
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="delete-button"
                                                    onClick={() =>
                                                        handleDelete(
                                                            employee.employee_id
                                                        )
                                                    }
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="8">
                                            No employees found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
        </div>
    );
}

export default EmployeeList;
