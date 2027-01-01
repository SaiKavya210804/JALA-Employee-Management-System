
import { useState } from "react";

import {
    BrowserRouter,
    Routes,
    Route,
    NavLink,
    useParams
} from "react-router-dom";

import EmployeeList from "./pages/EmployeeList";
import AddEmployee from "./pages/AddEmployee";
import EditEmployee from "./pages/EditEmployee";
import MultipleTabs from "./pages/MultipleTabs";
import Menu from "./pages/Menu";
import Autocomplete from "./pages/Autocomplete";
import CollapsibleContent from "./pages/CollapsibleContent";
import Images from "./pages/Images";
import Slider from "./pages/Slider";
import Tooltip from "./pages/Tooltip";
import Popup from "./pages/Popup";
import Links from "./pages/Links";
import CSSProperties from "./pages/CSSProperties";
import Frames from "./pages/Frames";

import "./App.css";


/* =====================================================
   LOGIN
===================================================== */

const DEMO_EMAIL = "training@jalaacademy.com";
const DEMO_PASSWORD = "jobprogram";

function Login({ onLogin }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        if (
            email.trim().toLowerCase() === DEMO_EMAIL &&
            password === DEMO_PASSWORD
        ) {
            onLogin(rememberMe);
        } else {
            setError("Invalid email or password. Please try again.");
        }
    }

    return (
        <div className="login-page">

            <div className="login-heading">
                <h1>JALA Academy</h1>
                <p>The world's leading academy</p>
            </div>

            <div className="login-notice">
                Please use the demo credentials provided below to log in.
            </div>

            <div className="login-card">

                <h2>Login</h2>

                <p className="login-subtitle">
                    Sign in to continue to JALA Academy
                </p>

                <form onSubmit={handleSubmit}>

                    <div className="login-form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div className="login-form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            required
                        />
                    </div>

                    <div className="login-options">
                        <label>
                            <input
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(e) =>
                                    setRememberMe(e.target.checked)
                                }
                            />
                            Remember Me
                        </label>

                        <span>Forgot Password?</span>
                    </div>

                    {error && (
                        <p className="login-error">{error}</p>
                    )}

                    <button
                        type="submit"
                        className="login-button"
                    >
                        Login
                    </button>

                </form>

                <div className="login-demo-details">
                    <p><strong>Demo Credentials</strong></p>
                    <p>Email: {DEMO_EMAIL}</p>
                    <p>Password: {DEMO_PASSWORD}</p>
                </div>

            </div>
        </div>
    );
}


/* =====================================================
   DASHBOARD
===================================================== */

function Dashboard() {
    return (
        <div className="dashboard-page">
            <h1>Welcome to JALA Academy</h1>

            <p className="dashboard-subtitle">
                The world's leading academy
            </p>

            <div className="dashboard-welcome">
                <p>
                    Welcome to JALA Academy. Explore the application
                    using the navigation menu on the left.
                </p>

                <p>
                    Use the Employee section to create, search,
                    update and manage employee records.
                </p>

                <div className="dashboard-notice">
                    Select an option from the sidebar to get started.
                </div>
            </div>
        </div>
    );
}


/* =====================================================
   MORE MENU OPTIONS
===================================================== */

const moreOptions = [
    { label: "Multiple Tabs", path: "multiple-tabs" },
    { label: "Menu", path: "menu" },
    { label: "Autocomplete", path: "autocomplete" },
    { label: "Collapsible Content", path: "collapsible-content" },
    { label: "Images", path: "images" },
    { label: "Slider", path: "slider" },
    { label: "Tooltip", path: "tooltip" },
    { label: "Popup", path: "popup" },
    { label: "Links", path: "links" },
    { label: "CSS Properties", path: "css-properties" },
    { label: "Frames", path: "frames" }
];


/* =====================================================
   MORE MENU PAGE TITLES
===================================================== */

const featureTitles = {
    "multiple-tabs": "Multiple Tabs",
    "menu": "Menu",
    "autocomplete": "Autocomplete",
    "collapsible-content": "Collapsible Content",
    "images": "Images",
    "slider": "Slider",
    "tooltip": "Tooltip",
    "popup": "Popup",
    "links": "Links",
    "css-properties": "CSS Properties",
    "frames": "Frames"
};


/* =====================================================
   MORE MENU FEATURE PAGE
===================================================== */

function FeaturePlaceholder() {
    const { feature } = useParams();

    if (feature === "multiple-tabs") {
        return <MultipleTabs />;
    }

    if (feature === "menu") {
        return <Menu />;
    }

    if (feature === "autocomplete") {
        return <Autocomplete />;
    }

    if (feature === "collapsible-content") {
        return <CollapsibleContent />;
    }

    if (feature === "images") {
        return <Images />;
    }

    if (feature === "slider") {
        return <Slider />;
    }

    if (feature === "tooltip") {
        return <Tooltip />;
    }

    if (feature === "popup") {
        return <Popup />;
    }

    if (feature === "links") {
        return <Links />;
    }
    
    if (feature === "css-properties") {
        return <CSSProperties />;
    }

    if (feature === "frames") {
        return <Frames />;
    }

    const title = featureTitles[feature] || "Feature";

    return (
        <div className="employee-page">
            <h1>{title}</h1>
            <p>
                This section is part of the JALA Academy assessment.
                Its functionality will be implemented in a later step.
            </p>
        </div>
    );
}


/* =====================================================
   SETTINGS
===================================================== */

function SettingsPlaceholder() {
    return (
        <div className="employee-page">
            <h1>Settings</h1>
            <p>Settings section will be implemented later.</p>
        </div>
    );
}


/* =====================================================
   SIDEBAR NAVIGATION
===================================================== */

function Sidebar() {
    const [employeeOpen, setEmployeeOpen] = useState(true);
    const [moreOpen, setMoreOpen] = useState(true);
    
    return (
        <aside className="sidebar">

            <div className="sidebar-profile">
                <h3>Guest User</h3>
                <p>Admin</p>
            </div>


            {/* Home */}

            <NavLink
                to="/"
                end
                className={({ isActive }) =>
                    `sidebar-link ${isActive ? "active" : ""}`
                }
            >
                Home
            </NavLink>


            {/* Employee Section */}

            <div className="sidebar-section">

                <button
                    type="button"
                    className="sidebar-toggle"
                    onClick={() => setEmployeeOpen(!employeeOpen)}
                    aria-expanded={employeeOpen}
                >
                    <span>Employee</span>

                    <span className="sidebar-arrow">
                        {employeeOpen ? "▲" : "▼"}
                    </span>
                </button>

                {employeeOpen && (
                    <div className="sidebar-submenu">

                        <NavLink
                            to="/add-employee"
                            className={({ isActive }) =>
                                `sidebar-link ${isActive ? "active" : ""}`
                            }
                        >
                            Create
                        </NavLink>

                        <NavLink
                            to="/employees"
                            className={({ isActive }) =>
                                `sidebar-link ${isActive ? "active" : ""}`
                            }
                        >
                            Search
                        </NavLink>

                    </div>
                )}
            </div>


            {/* More Section */}

            <div className="sidebar-section">

                <button
                    type="button"
                    className="sidebar-toggle"
                    onClick={() => setMoreOpen(!moreOpen)}
                    aria-expanded={moreOpen}
                >
                    <span>More</span>

                    <span className="sidebar-arrow">
                        {moreOpen ? "▲" : "▼"}
                    </span>
                </button>

                {moreOpen && (
                    <div className="sidebar-submenu">

                        {moreOptions.map((option) => (
                            <NavLink
                                key={option.path}
                                to={`/more/${option.path}`}
                                className={({ isActive }) =>
                                    `sidebar-link ${isActive ? "active" : ""}`
                                }
                            >
                                {option.label}
                            </NavLink>
                        ))}

                    </div>
                )}
            </div>


            <div className="sidebar-divider"></div>


            {/* Settings */}

            <NavLink
                to="/settings"
                className={({ isActive }) =>
                    `sidebar-link ${isActive ? "active" : ""}`
                }
            >
                Settings
            </NavLink>

        </aside>
    );
}


/* =====================================================
   MAIN APPLICATION LAYOUT
===================================================== */


function AppLayout({ onLogout }) {
    return (
        <div className="app-container">

            <header className="app-header">
                <h2 className="app-brand">JALA Academy</h2>

                <button
                    type="button"
                    className="logout-button"
                    onClick={onLogout}
                >
                    Logout
                </button>
            </header>

            <div className="app-layout">

                <Sidebar />

                <main className="main-content">

                    <Routes>

                        <Route path="/" element={<Dashboard />} />

                        <Route path="/employees" element={<EmployeeList />} />

                        <Route path="/add-employee" element={<AddEmployee />} />

                        <Route
                            path="/edit-employee/:employeeId"
                            element={<EditEmployee />}
                        />

                        <Route
                            path="/more/:feature"
                            element={<FeaturePlaceholder />}
                        />

                        <Route
                            path="/settings"
                            element={<SettingsPlaceholder />}
                        />

                        <Route
                            path="*"
                            element={
                                <div className="employee-page">
                                    <h1>Page Not Found</h1>
                                    <p>The page you requested does not exist.</p>
                                </div>
                            }
                        />

                    </Routes>

                </main>

            </div>

        </div>
    );
}



/* =====================================================
   APP CONTROLLER
===================================================== */

function AppController() {
    const [isLoggedIn, setIsLoggedIn] = useState(
        localStorage.getItem("jalaLoggedIn") === "true"
    );

    function handleLogin(rememberMe) {
        if (rememberMe) {
            localStorage.setItem("jalaLoggedIn", "true");
        } else {
            sessionStorage.setItem("jalaLoggedIn", "true");
        }

        setIsLoggedIn(true);
    }

    function handleLogout() {
        localStorage.removeItem("jalaLoggedIn");
        sessionStorage.removeItem("jalaLoggedIn");
        setIsLoggedIn(false);
    }

    if (!isLoggedIn) {
        return <Login onLogin={handleLogin} />;
    }

    return <AppLayout onLogout={handleLogout} />;
}


/* =====================================================
   APP
===================================================== */

function App() {
    return (
        <BrowserRouter>
            <AppController />
        </BrowserRouter>
    );
}

export default App;
