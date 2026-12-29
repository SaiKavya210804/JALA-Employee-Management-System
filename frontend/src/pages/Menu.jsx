
import { useState } from "react";

import "./../App.css";

function Menu() {
    const [activeTab, setActiveTab] = useState("single");
    const [selectedItem, setSelectedItem] = useState("");

    const menuItems = {
        Testing: [
            "Selenium",
            "Manual Testing",
            "DB Testing",
            "Unit Testing",
        ],
        Java: [
            "Adv Java",
            "Core Java",
            "Spring",
            "Hibernate",
        ],
        ".Net": [
            "C#",
            "ASP.NET",
            "ADO.NET",
            "MVC",
        ],
        Database: [
            "SQL",
            "MySQL",
            "Oracle",
            "H2",
        ],
    };

    const handleTabChange = (tab) => {
        setActiveTab(tab);
        setSelectedItem("");
    };

    const handleSelection = (item) => {
        setSelectedItem(item);
    };

    return (
        <div className="menu-page">

            <h1>Menu</h1>
            <p className="menu-subtitle">
                Explore Single Menu and Multi Menu options.
            </p>

            {/* Menu Tabs */}
            <div className="menu-tabs">
                <button
                    className={
                        activeTab === "single" ? "active" : ""
                    }
                    onClick={() => handleTabChange("single")}
                >
                    Single Menu
                </button>

                <button
                    className={
                        activeTab === "multi" ? "active" : ""
                    }
                    onClick={() => handleTabChange("multi")}
                >
                    Multi Menu
                </button>
            </div>

            {/* Menu Content */}
            <div className="menu-content">

                <div className="menu-options">

                    {Object.entries(menuItems).map(
                        ([category, subItems]) => (
                            <div
                                className="menu-category"
                                key={category}
                            >
                                {activeTab === "single" ? (

                                    <button
                                        className="menu-category-button"
                                        onClick={() =>
                                            handleSelection(category)
                                        }
                                    >
                                        {category}
                                    </button>

                                ) : (

                                    <>
                                        <button
                                            className="menu-category-button"
                                            type="button"
                                        >
                                            {category}
                                        </button>

                                        <div className="menu-submenu">
                                            {subItems.map((item) => (
                                                <button
                                                    key={item}
                                                    type="button"
                                                    onClick={() =>
                                                        handleSelection(item)
                                                    }
                                                >
                                                    {item}
                                                </button>
                                            ))}
                                        </div>
                                    </>

                                )}
                            </div>
                        )
                    )}

                </div>

                {/* Selection Message */}
                <div className="menu-selection">
                    {selectedItem ? (
                        <p>
                            You have selected{" "}
                            <strong>{selectedItem}</strong>
                            {activeTab === "single" && " Menu Option"}.
                        </p>
                    ) : (
                        <p>
                            You have Selected Nothing Menu Option.
                        </p>
                    )}
                </div>

            </div>

        </div>
    );
}

export default Menu;
