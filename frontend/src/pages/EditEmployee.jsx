
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    getEmployee,
    updateEmployee
} from "../services/employeeService";

import {
    COUNTRIES,
    CITIES_BY_COUNTRY,
    SKILLS
} from "../data/formOptions";

function EditEmployee() {
    const { employeeId } = useParams();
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

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadEmployee = async () => {
            try {
                const data = await getEmployee(employeeId);

                setFormData({
                    first_name: data.first_name || "",
                    last_name: data.last_name || "",
                    email: data.email || "",
                    mobile_number: data.mobile_number || "",
                    date_of_birth: data.date_of_birth || "",
                    gender: data.gender || "",
                    address: data.address || "",
                    country: data.country || "",
                    city: data.city || "",
                    other_city: data.other_city || false,
                    skills: data.skills || [],
                });
            } catch (err) {
                setError("Unable to load employee details.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        loadEmployee();
    }, [employeeId]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    // Reset city when the country changes
    const handleCountryChange = (e) => {
        setFormData((previous) => ({
            ...previous,
            country: e.target.value,
            city: "",
            other_city: false,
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

        if (!formData.city.trim()) {
            setError("Please select or enter a city.");
            return;
        }

        try {
            setSaving(true);

            await updateEmployee(employeeId, formData);

            alert("Employee updated successfully!");
            navigate("/employees");
        } catch (err) {
            setError(
                err.response?.data?.detail ||
                "Unable to update employee. Please try again."
            );
            console.error(err);
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <p>Loading employee details...</p>;
    }

    if (error && !formData.first_name) {
        return (
            <div className="employee-page">
                <p className="error-message">{error}</p>
                <button onClick={() => navigate("/employees")}>
                    Back to Employee List
                </button>
            </div>
        );
    }

    const availableCities = CITIES_BY_COUNTRY[formData.country] || [];

    // Keep existing values visible even if they are not in our curated lists
    const availableCountries = [
        ...new Set([
            ...COUNTRIES,
            ...(formData.country ? [formData.country] : [])
        ])
    ];

    const cityOptions = [
        ...new Set([
            ...availableCities,
            ...(formData.city ? [formData.city] : [])
        ])
    ];

    // Preserve older skill values already saved in MongoDB
    const availableSkills = [
        ...new Set([
            ...SKILLS,
            ...formData.skills
        ])
    ];

    return (
        <div className="employee-page">
            <h1>Edit Employee</h1>
            <p>Update the employee details below.</p>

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
                            placeholder="Enter house number, building, street, area and landmark"
                            rows="3"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Country</label>
                        <select
                            name="country"
                            value={formData.country}
                            onChange={handleCountryChange}
                            required
                        >
                            <option value="">Select Country</option>

                            {availableCountries.map((country) => (
                                <option key={country} value={country}>
                                    {country}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label>City</label>

                        {formData.other_city ? (
                            <input
                                type="text"
                                name="city"
                                placeholder="Enter your city"
                                value={formData.city}
                                onChange={handleChange}
                                required
                            />
                        ) : (
                            <select
                                name="city"
                                value={formData.city}
                                onChange={handleChange}
                                required
                                disabled={!formData.country}
                            >
                                <option value="">Select City</option>

                                {cityOptions.map((city) => (
                                    <option key={city} value={city}>
                                        {city}
                                    </option>
                                ))}
                            </select>
                        )}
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
                        {availableSkills.map((skill) => (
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

                {error && (
                    <p className="error-message">{error}</p>
                )}

                <div className="form-actions">
                    <button type="submit" disabled={saving}>
                        {saving ? "Updating..." : "Update Employee"}
                    </button>

                    <button
                        type="button"
                        className="cancel-button"
                        onClick={() => navigate("/employees")}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}

export default EditEmployee;
