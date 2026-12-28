
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createEmployee } from "../services/employeeService";

function AddEmployee() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        email: "",
        mobile_number: "",
        date_of_birth: "",
        gender: "",
        address: "",
        country: "",
        city: "",
        other_city: false,
        skills: [],
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSkillChange = (e) => {
        const { value, checked } = e.target;

        setFormData((previous) => ({
            ...previous,
            skills: checked
                ? [...previous.skills, value]
                : previous.skills.filter((skill) => skill !== value),
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!formData.gender) {
            setError("Please select a gender.");
            return;
        }

        if (!formData.skills.length) {
            setError("Please select at least one skill.");
            return;
        }

        try {
            setLoading(true);
            await createEmployee(formData);
            alert("Employee added successfully!");
            navigate("/");
        } catch (err) {
            setError(
                err.response?.data?.detail ||
                "Unable to add employee. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="employee-page">
            <h1>Add Employee</h1>
            <p>Enter the employee details below.</p>

            <form onSubmit={handleSubmit} className="employee-form">
                <div className="form-grid">
                    <div className="form-group">
                        <label>First Name</label>
                        <input
                            name="first_name"
                            value={formData.first_name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Last Name</label>
                        <input
                            name="last_name"
                            value={formData.last_name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Mobile Number</label>
                        <input
                            type="tel"
                            name="mobile_number"
                            value={formData.mobile_number}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Date Of Birth</label>
                        <input
                            type="date"
                            name="date_of_birth"
                            value={formData.date_of_birth}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Gender</label>
                        <select
                            name="gender"
                            value={formData.gender}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                        </select>
                    </div>

                    <div className="form-group full-width">
                        <label>Address</label>
                        <textarea
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Country</label>
                        <input
                            name="country"
                            value={formData.country}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>City</label>
                        <input
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                <div className="form-group checkbox-group">
                    <label>
                        <input
                            type="checkbox"
                            name="other_city"
                            checked={formData.other_city}
                            onChange={handleChange}
                        />
                        Other City
                    </label>
                </div>

                <div className="form-group">
                    <label>Skills</label>

                    <div className="skills-grid">
                        {[
                            "C",
                            "Java",
                            "Python",
                            "QA Automation",
                            "DevOps",
                            "Web Automation",
                            "Full Stack Developer",
                            "Middleware",
                            "React",
                            "SQL",
                        ].map((skill) => (
                            <label key={skill}>
                                <input
                                    type="checkbox"
                                    value={skill}
                                    checked={formData.skills.includes(skill)}
                                    onChange={handleSkillChange}
                                />
                                {skill}
                            </label>
                        ))}
                    </div>
                </div>

                {error && <p className="error-message">{error}</p>}

                <div className="form-actions">
                    <button type="submit" disabled={loading}>
                        {loading ? "Saving..." : "Save Employee"}
                    </button>

                    <button
                        type="button"
                        className="cancel-button"
                        onClick={() => navigate("/")}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}

export default AddEmployee;
