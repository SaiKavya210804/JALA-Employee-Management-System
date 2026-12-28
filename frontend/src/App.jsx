
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import EmployeeList from "./pages/EmployeeList";
import AddEmployee from "./pages/AddEmployee";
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
                        <Route path="/" element={<EmployeeList />} />
                        <Route
                            path="/add-employee"
                            element={<AddEmployee />}
                        />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}

export default App;
