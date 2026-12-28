
import { useCallback, useEffect, useState } from "react";
import { getEmployees, deleteEmployee } from "../services/employeeService";

function EmployeeList() {
    const [employees, setEmployees] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchEmployees = useCallback(async () => {
        try {
            const data = await getEmployees(search);
            setEmployees(data);
            setError("");
        } catch (err) {
            setError("Unable to load employees. Please check the backend.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [search]);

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
                    setError("Unable to load employees. Please check the backend.");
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

    return (
        <div className="employee-page">
            <h1>Employee Management</h1>
            <p>View and manage employee records.</p>

            <div className="employee-toolbar">
                <input
                    type="text"
                    placeholder="Search by name, email or mobile..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {loading && <p>Loading employees...</p>}

            {error && <p className="error-message">{error}</p>}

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
                                                {employee.first_name} {employee.last_name}
                                            </td>
                                            <td>{employee.mobile_number}</td>
                                            <td>{employee.email}</td>
                                            <td>{employee.gender}</td>
                                            <td>{employee.date_of_birth}</td>
                                            <td>{employee.country}</td>
                                            <td>{employee.city}</td>
                                            <td>
                                                <button
                                                    className="delete-button"
                                                    onClick={() =>
                                                        handleDelete(employee.employee_id)
                                                    }
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="8">No employees found.</td>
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
