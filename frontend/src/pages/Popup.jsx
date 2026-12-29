const popupOptions = [
    {
        label: "Popup One",
        url: "https://www.google.com",
    },
    {
        label: "Popup Two",
        url: "https://www.tutorialspoint.com",
    },
    {
        label: "Popup Three",
        url: "https://www.w3schools.com",
    },
    {
        label: "Popup Four",
        url: "https://developer.mozilla.org",
    },
    {
        label: "Popup Five",
        url: "https://react.dev",
    },
    {
        label: "Popup Six",
        url: "https://www.python.org",
    },
    {
        label: "Popup Seven",
        url: "https://www.java.com",
    },
    {
        label: "Popup Eight",
        url: "https://github.com",
    },
    {
        label: "Popup Nine",
        url: "https://www.jalaacademy.com",
    },
];

function Popup() {
    const openPopup = (url) => {
        const popupWindow = window.open(
            url,
            "_blank",
            "width=1000,height=700,resizable=yes,scrollbars=yes"
        );

        if (!popupWindow) {
            alert("Popup blocked! Please allow popups for this website.");
        }
    };

    return (
        <div className="employee-page popup-page">
            <h1>Popup</h1>

            <section className="popup-card">
                <div className="popup-grid">
                    {popupOptions.map((option, index) => (
                        <button
                            key={index}
                            type="button"
                            className="popup-button"
                            onClick={() => openPopup(option.url)}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default Popup;