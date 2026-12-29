
import { useState } from "react";

const TAG_OPTIONS = [
    "Java",
    "Python",
    "JavaScript",
    "React",
    "Angular",
    "HTML",
    "CSS",
    "SQL",
    "MySQL",
    "MongoDB",
    "Selenium",
    "Manual Testing",
    "AWS",
    "DevOps",
];

function Autocomplete() {
    const [activeTab, setActiveTab] = useState("single");
    const [input, setInput] = useState("");
    const [singleValue, setSingleValue] = useState("");
    const [multipleValues, setMultipleValues] = useState([]);

    const isMultiple = activeTab === "multiple";

    const selectedValues = isMultiple
        ? multipleValues
        : singleValue
            ? [singleValue]
            : [];

    const suggestions = TAG_OPTIONS.filter((tag) => {
        const matches = tag.toLowerCase().includes(input.toLowerCase());

        return (
            input.trim() !== "" &&
            matches &&
            !selectedValues.includes(tag)
        );
    });

    const handleTabChange = (tab) => {
        setActiveTab(tab);
        setInput("");
    };

    const handleSelect = (tag) => {
        if (isMultiple) {
            setMultipleValues((previous) => [...previous, tag]);
        } else {
            setSingleValue(tag);
        }

        setInput("");
    };

    const handleRemove = (tag) => {
        if (isMultiple) {
            setMultipleValues((previous) =>
                previous.filter((item) => item !== tag)
            );
        } else {
            setSingleValue("");
        }
    };

    return (
        <div className="autocomplete-page">
            <h1>Autocomplete</h1>
            <p className="autocomplete-subtitle">
                Search and select one or more tags.
            </p>

            <div className="autocomplete-tabs">
                <button
                    className={!isMultiple ? "active" : ""}
                    onClick={() => handleTabChange("single")}
                >
                    Single Value
                </button>

                <button
                    className={isMultiple ? "active" : ""}
                    onClick={() => handleTabChange("multiple")}
                >
                    Multiple Values
                </button>
            </div>

            <div className="autocomplete-content">
                <label htmlFor="tag-input">Tag</label>

                <div className="autocomplete-input-area">
                    {isMultiple && (
                        <div className="selected-tags">
                            {multipleValues.map((tag) => (
                                <span className="selected-tag" key={tag}>
                                    {tag}
                                    <button
                                        type="button"
                                        onClick={() => handleRemove(tag)}
                                        aria-label={`Remove ${tag}`}
                                    >
                                        ×
                                    </button>
                                </span>
                            ))}
                        </div>
                    )}

                    {!isMultiple && singleValue && (
                        <div className="selected-tags">
                            <span className="selected-tag">
                                {singleValue}
                                <button
                                    type="button"
                                    onClick={() => handleRemove(singleValue)}
                                    aria-label={`Remove ${singleValue}`}
                                >
                                    ×
                                </button>
                            </span>
                        </div>
                    )}

                    <input
                        id="tag-input"
                        type="text"
                        value={input}
                        placeholder="Start typing a tag..."
                        onChange={(e) => setInput(e.target.value)}
                    />

                    {suggestions.length > 0 && (
                        <div className="autocomplete-suggestions">
                            {suggestions.map((tag) => (
                                <button
                                    type="button"
                                    key={tag}
                                    onClick={() => handleSelect(tag)}
                                >
                                    {tag}
                                </button>
                            ))}
                        </div>
                    )}

                    {input.trim() !== "" && suggestions.length === 0 && (
                        <p className="no-suggestions">
                            No matching tags found.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Autocomplete;
