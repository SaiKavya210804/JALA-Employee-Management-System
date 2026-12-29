function Tooltip() {
    return (
        <div className="employee-page tooltip-page">
            <h1>Tooltip</h1>

            <section className="tooltip-card">
                <div className="tooltip-wrapper">
                    <button type="button" className="tooltip-button">
                        Hover over this button
                    </button>

                    <span className="tooltip-text">
                        Thank you for being here!
                    </span>
                </div>
            </section>
        </div>
    );
}

export default Tooltip;