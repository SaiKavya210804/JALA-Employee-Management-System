
import { useState } from "react";

const cssTabs = [
    "Links",
    "Labels",
    "Buttons",
    "Alerts",
    "Progress Bars"
];

function CSSProperties() {
    const [activeTab, setActiveTab] = useState("Links");

    const renderContent = () => {
        switch (activeTab) {
            case "Links":
                return (
                    <div className="css-demo-section">
                        <h2>Links</h2>
                        <p>Examples of styled links:</p>

                        <div className="css-demo-links">
                            <a href="https://www.google.com" target="_blank" rel="noreferrer">Google</a>
                            <a href="https://www.w3schools.com" target="_blank" rel="noreferrer">W3Schools</a>
                            <a href="https://www.tutorialspoint.com" target="_blank" rel="noreferrer">TutorialsPoint</a>
                        </div>
                    </div>
                );

            case "Labels":
                return (
                    <div className="css-demo-section">
                        <h2>Labels</h2>
                        <p>Examples of different label styles:</p>

                        <div className="css-demo-labels">
                            <span className="demo-label primary">Primary Label</span>
                            <span className="demo-label success">Success Label</span>
                            <span className="demo-label warning">Warning Label</span>
                            <span className="demo-label danger">Danger Label</span>
                        </div>
                    </div>
                );

            case "Buttons":
                return (
                    <div className="css-demo-section">
                        <h2>Buttons</h2>
                        <p>Examples of different button styles:</p>

                        <div className="css-demo-buttons">
                            <button className="demo-button primary">Primary</button>
                            <button className="demo-button success">Success</button>
                            <button className="demo-button warning">Warning</button>
                            <button className="demo-button danger">Danger</button>
                            <button className="demo-button secondary">Secondary</button>
                        </div>
                    </div>
                );

            case "Alerts":
                return (
                    <div className="css-demo-section">
                        <h2>Alerts</h2>
                        <p>Examples of different alert messages:</p>

                        <div className="css-demo-alert success">
                            <strong>Success!</strong> Your operation was completed successfully.
                        </div>

                        <div className="css-demo-alert info">
                            <strong>Information!</strong> This is an informational message.
                        </div>

                        <div className="css-demo-alert warning">
                            <strong>Warning!</strong> Please check the information.
                        </div>

                        <div className="css-demo-alert danger">
                            <strong>Error!</strong> Something went wrong.
                        </div>
                    </div>
                );

            case "Progress Bars":
                return (
                    <div className="css-demo-section">
                        <h2>Progress Bars</h2>
                        <p>Examples of different progress indicators:</p>

                        {[25, 50, 75, 100].map((value) => (
                            <div className="css-progress-item" key={value}>
                                <span>{value}% Complete</span>
                                <div className="css-progress-track">
                                    <div
                                        className="css-progress-fill"
                                        style={{ width: `${value}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="employee-page css-properties-page">
            <h1>CSS Properties</h1>

            <div className="css-property-tabs">
                {cssTabs.map((tab) => (
                    <button
                        key={tab}
                        type="button"
                        className={`css-property-tab ${
                            activeTab === tab ? "active" : ""
                        }`}
                        onClick={() => setActiveTab(tab)}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div className="css-property-content">
                {renderContent()}
            </div>
        </div>
    );
}

export default CSSProperties;
