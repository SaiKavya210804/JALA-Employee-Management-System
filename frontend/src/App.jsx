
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

import "./App.css";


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

function AppLayout() {
    return (
        <div className="app-container">

            <header className="app-header">
                <h2 className="app-brand">Magnus</h2>
            </header>

            <div className="app-layout">

                <Sidebar />

                <main className="main-content">

                    <Routes>

                        <Route
                            path="/"
                            element={<Dashboard />}
                        />

                        <Route
                            path="/employees"
                            element={<EmployeeList />}
                        />

                        <Route
                            path="/add-employee"
                            element={<AddEmployee />}
                        />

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
   APP
===================================================== */

function App() {
    return (
        <BrowserRouter>
            <AppLayout />
        </BrowserRouter>
    );
}

export default App;
