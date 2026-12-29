
import { useState } from "react";
import "./../App.css";

const singleSections = [
    {
        title: "Know your goals and Prioritize Wisely",
        content: (
            <>
                <p>
                    What are your priorities for the day? Make a list of your
                    priorities and plan your day. The tasks of the day must be
                    outlined with the most important and urgent ones on top.
                </p>
                <p>
                    Likewise, determine your short-term and long-term goals
                    and evaluate your progress frequently.
                </p>
            </>
        ),
    },
    {
        title: "Be focused and Eliminate Distractions",
        content: (
            <p>
                Are you really present physically and mentally? Try to block
                out all distractions so that you can concentrate on your work
                and remain focused on your goals.
            </p>
        ),
    },
    {
        title: "Chose the right mentor to Succeed in career",
        content: (
            <>
                <p>
                    There is a big difference between a mentor and a coach.
                </p>
                <p>
                    Mentoring is a long-term process based on mutual trust
                    and respect. Coaching, on the other hand, is for a short
                    period of time.
                </p>
                <p>
                    The topmost priority of a mentor is to help develop skills
                    that are not just relevant for the mentees in their present
                    job, but also for the future. A mentor has the first-hand
                    experience in the industry.
                </p>
            </>
        ),
    },
];

const multipleSections = [
    {
        title: "Collaborate with Colleagues",
        content: (
            <>
                <p>Teach and learn from each other.</p>
                <p>Collaborate on lesson plans – Two minds are better than one.</p>
                <p>Build your own social network.</p>
                <p>Get feedback regularly.</p>
                <p>Work together to solve problems.</p>
                <p>Become a teacher-leader.</p>
                <p>Adopt a team mentality.</p>
                <p>Ask for help.</p>
                <p>Find a mentor.</p>
                <p>Be open to new ideas.</p>
            </>
        ),
    },
    {
        title: "Learn Anything Quickly",
        content: (
            <>
                <p>Learn by doing. Always play with the code while learning.</p>
                <p>Ask for help. You’ll need it.</p>
                <p>TEACH SOMEONE ELSE.</p>
                <p>FOCUS ON THE 20%.</p>
                <p>Identifying the problem that needs solving.</p>
                <p>Seek out more online resources. There’s a wealth of content.</p>
                <p>Don’t just read the sample code. Tinker with it!</p>
                <p>Take breaks when debugging.</p>
                <p>Keep Calm and Keep On Coding.</p>
            </>
        ),
    },
    {
        title: "Reasons People Give Up on Their Goals Too Early",
        content: (
            <>
                <p>They want the outcome more than they want to obtain a skill.</p>
                <p>They do not have the discipline to stick with their idea long enough to see it live.</p>
                <p>They get distracted by what someone else is doing.</p>
                <p>They don't believe in themselves enough.</p>
                <p>They fail once—and never try again.</p>
                <p>They don't learn how to discipline themselves.</p>
                <p>They care more about the end result, not the process.</p>
                <p>They surround themselves with people who are a negative influence.</p>
                <p>They would rather settle for short-term rewards.</p>
                <p>They don't have a guaranteed path to achieve success.</p>
                <p>They don’t have the discipline to work hard enough.</p>
                <p>They become distracted by other aspects of their life.</p>
                <p>They don't know that failure is normal.</p>
            </>
        ),
    },
    {
        title: "Signs of Settling For Less In Life",
        content: (
            <>
                <p>You are always tired.</p>
                <p>You keep saying "after".</p>
                <p>You don’t think you can.</p>
                <p>You think a lot, but do little.</p>
                <p>You are playing small and you think it’s OK.</p>
                <p>WhatsApp, Facebook, and TV are the highlight of your day.</p>
                <p>You are not ready to break comfort.</p>
                <p>You rely on escapism.</p>
                <p>You have the exact same friends.</p>
                <p>You have no idea what you want.</p>
                <p>You don't think you deserve better.</p>
            </>
        ),
    },
];

function CollapsibleContent() {
    const [activeTab, setActiveTab] = useState("single");
    const [singleOpen, setSingleOpen] = useState(null);
    const [multipleOpen, setMultipleOpen] = useState([]);

    const isSingle = activeTab === "single";
    const sections = isSingle ? singleSections : multipleSections;

    const handleTabChange = (tab) => {
        setActiveTab(tab);
        setSingleOpen(null);
        setMultipleOpen([]);
    };

    const toggleSingle = (index) => {
        setSingleOpen((previous) =>
            previous === index ? null : index
        );
    };

    const toggleMultiple = (index) => {
        setMultipleOpen((previous) =>
            previous.includes(index)
                ? previous.filter((item) => item !== index)
                : [...previous, index]
        );
    };

    return (
        <div className="collapse-page">
            <h1>Collapsible Content</h1>
            <p className="collapse-subtitle">
                Explore single and multiple collapsible sections.
            </p>

            <div className="collapse-tabs">
                <button
                    className={isSingle ? "active" : ""}
                    onClick={() => handleTabChange("single")}
                >
                    Single Collapse
                </button>

                <button
                    className={!isSingle ? "active" : ""}
                    onClick={() => handleTabChange("multiple")}
                >
                    Multiple Collapse
                </button>
            </div>

            <div className="collapse-list">
                {sections.map((section, index) => {
                    const isOpen = isSingle
                        ? singleOpen === index
                        : multipleOpen.includes(index);

                    return (
                        <div className="collapse-item" key={section.title}>
                            <button
                                type="button"
                                className={`collapse-trigger ${isOpen ? "open" : ""}`}
                                onClick={() =>
                                    isSingle
                                        ? toggleSingle(index)
                                        : toggleMultiple(index)
                                }
                                aria-expanded={isOpen}
                            >
                                <span>{section.title}</span>
                                <span className="collapse-icon">
                                    {isOpen ? "−" : "+"}
                                </span>
                            </button>

                            {isOpen && (
                                <div className="collapse-panel">
                                    {section.content}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default CollapsibleContent;
