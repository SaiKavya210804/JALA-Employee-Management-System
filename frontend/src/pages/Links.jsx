import { useState } from "react";

const linkTabs = [
    "Working Links",
    "Broken Links",
    "Image Links",
    "Status Codes",
];

const statusLinks = [
    { label: "200", url: "https://httpstat.us/200" },
    { label: "301", url: "https://httpstat.us/301" },
    { label: "404", url: "https://httpstat.us/404" },
    { label: "500", url: "https://httpstat.us/500" },
];

function Links() {
    const [activeTab, setActiveTab] = useState("Working Links");

    return (
        <div className="employee-page links-page">
            <h1>Links</h1>

            <section className="links-card">

                <div className="links-tabs">
                    {linkTabs.map((tab) => (
                        <button
                            key={tab}
                            type="button"
                            className={`links-tab ${
                                activeTab === tab ? "active" : ""
                            }`}
                            onClick={() => setActiveTab(tab)}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <div className="links-content">

                    {activeTab === "Working Links" && (
                        <div className="link-list">
                            <a href="https://www.google.com" target="_blank" rel="noreferrer">
                                Link 1
                            </a>
                            <a href="https://www.tutorialspoint.com" target="_blank" rel="noreferrer">
                                Link 2
                            </a>
                            <a href="https://www.w3schools.com" target="_blank" rel="noreferrer">
                                Link 3
                            </a>
                        </div>
                    )}

                    {activeTab === "Broken Links" && (
                        <div className="link-list">
                            <a href="https://example.com/nonexistent-page-1" target="_blank" rel="noreferrer">
                                Link 1
                            </a>
                            <a href="https://example.com/nonexistent-page-2" target="_blank" rel="noreferrer">
                                Link 2
                            </a>
                            <a href="https://example.com/nonexistent-page-3" target="_blank" rel="noreferrer">
                                Link 3
                            </a>
                        </div>
                    )}

                    {activeTab === "Image Links" && (
                        <div className="image-link-list">

                            <a href="https://www.google.com" target="_blank" rel="noreferrer">
                                <img
                                    src="https://cdn.simpleicons.org/google/4285F4"
                                    alt="Google"
                                />
                            </a>

                            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
                                <img
                                    src="https://cdn.simpleicons.org/linkedin/0A66C2"
                                    alt="LinkedIn"
                                />
                            </a>

                            <a href="https://www.jalaacademy.com" target="_blank" rel="noreferrer">
                                <span className="jala-image-link">JALA</span>
                            </a>

                        </div>
                    )}

                    {activeTab === "Status Codes" && (
                        <div className="link-list status-link-list">
                            {statusLinks.map((item) => (
                                <a
                                    key={item.label}
                                    href={item.url}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    {item.label}
                                </a>
                            ))}
                        </div>
                    )}

                </div>
            </section>
        </div>
    );
}

export default Links;