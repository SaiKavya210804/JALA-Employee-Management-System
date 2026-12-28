
import {
    BrowserRouter,
    Routes,
    Route,
    Link
} from "react-router-dom";

import EmployeeList from "./pages/EmployeeList";
import AddEmployee from "./pages/AddEmployee";
import EditEmployee from "./pages/EditEmployee";

import "./App.css";

function App() {
    return (
        <BrowserRouter>
            <div className="app-container">

                <header className="app-header">
                    <h2>JALA Academy</h2>

                    <nav>
                        <Link to="/">Employee List</Link>
                        <Link to="/add-employee">Add Employee</Link>
                    </nav>
                </header>

                <main className="main-content">
                    <Routes>

                        {/* Employee List */}
                        <Route
                            path="/"
                            element={<EmployeeList />}
                        />

                        {/* Add Employee */}
                        <Route
                            path="/add-employee"
                            element={<AddEmployee />}
                        />

                        {/* Edit Employee */}
                        <Route
                            path="/edit-employee/:employeeId"
                            element={<EditEmployee />}
                        />

                    </Routes>
                </main>

            </div>
        </BrowserRouter>
    );
}

export default App;
