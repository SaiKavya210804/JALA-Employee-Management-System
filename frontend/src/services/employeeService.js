
import axios from "axios";

const API = axios.create({
    baseURL: "http://127.0.0.1:8000",
    headers: {
        "Content-Type": "application/json",
    },
});

// Get all employees or search employees
export const getEmployees = async (search = "") => {
    const response = await API.get("/employees", {
        params: { search },
    });
    return response.data;
};

// Get one employee
export const getEmployee = async (employeeId) => {
    const response = await API.get(`/employees/${employeeId}`);
    return response.data;
};

// Create employee
export const createEmployee = async (employeeData) => {
    const response = await API.post("/employees", employeeData);
    return response.data;
};

// Update employee
export const updateEmployee = async (employeeId, employeeData) => {
    const response = await API.put(
        `/employees/${employeeId}`,
        employeeData
    );
    return response.data;
};

// Delete employee
export const deleteEmployee = async (employeeId) => {
    const response = await API.delete(`/employees/${employeeId}`);
    return response.data;
};

export default API;
