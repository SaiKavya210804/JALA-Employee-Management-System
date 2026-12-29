
import { useState } from "react";

function MultipleTabs() {
    const [activeTab, setActiveTab] = useState("plan");

    const tabs = [
        { id: "plan", label: "Plan to Succeed", number: "01" },
        { id: "unlearning", label: "Unlearning", number: "02" },
        { id: "ways", label: "Ways of Unlearning", number: "03" },
    ];

    return (
        <div className="employee-page multiple-tabs-page">
            <div className="multiple-tabs-heading">
                <h1>Multiple Tabs</h1>
                <p>Explore the different learning topics below.</p>
            </div>

            <div className="multiple-tabs-navigation">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        type="button"
                        className={
                            activeTab === tab.id
                                ? "multiple-tab-button active"
                                : "multiple-tab-button"
                        }
                        onClick={() => setActiveTab(tab.id)}
                    >
                        <span className="tab-number">{tab.number}</span>
                        <span>{tab.label}</span>
                    </button>
                ))}
            </div>

            <div className="multiple-tabs-content">

                {activeTab === "plan" && (
                    <div className="tab-content">
                        <span className="tab-category">LEARNING JOURNEY</span>
                        <h2>Plan to Succeed</h2>

                        <p>
                            Congratulations, You are in the best place to
                            learn the technologies for JOB. Please strictly
                            follow the plan for the first 45 days to see the
                            unbelievable results.
                        </p>

                        <p>
                            You must UNLEARN to LEARN new things every day
                            as technologies are changing faster than ever
                            and Because the old rules will no longer apply...
                            and so your old knowledge is. It's time for us
                            to think beyond.
                        </p>

                        <p>
                            It's not just learning technologies, Also You
                            learn how to use your knowledge and experience
                            to get a job in less than 100 days.
                        </p>
                    </div>
                )}

                {activeTab === "unlearning" && (
                    <div className="tab-content">
                        <span className="tab-category">CHANGE YOUR THINKING</span>
                        <h2>Unlearning</h2>

                        <p>
                            Unlearning is the process of realizing that
                            something which we learned earlier is incorrect,
                            ineffective, or obsolete, admitting it and
                            deciding to erase such bad conditioning and
                            misconceptions from our mind for good. It is
                            the process of exploring what we have stored
                            in our system and deleting all the unnecessary
                            data. It is the process of saying bye to an old,
                            obsolete, and outdated paradigm and embracing
                            a new paradigm and willingly undergoing a
                            paradigm shift.
                        </p>

                        <p>
                            Unfortunately, we are controlled by myths
                            which do not allow us to open our eyes to reality.
                        </p>
                    </div>
                )}

                {activeTab === "ways" && (
                    <div className="tab-content">
                        <span className="tab-category">THINK DIFFERENTLY</span>
                        <h2>Ways of Unlearning</h2>

                        <p>
                            The first step towards becoming an “unlearned”
                            is not just to have a thirst for knowledge but
                            to question our knowledge. Discussing our
                            knowledge with those who are competent in a
                            particular field, being challenged constantly,
                            and being ready to be proved wrong will help
                            us understand whether what we have learned is
                            still relevant or obsolete. It is also important
                            to question one’s belief system and check
                            whether we are treating myths as scientific facts.
                        </p>

                        <p>
                            The next important step is to take steps to
                            develop creative and critical thinking.
                        </p>
                    </div>
                )}

            </div>
        </div>
    );
}

export default MultipleTabs;
