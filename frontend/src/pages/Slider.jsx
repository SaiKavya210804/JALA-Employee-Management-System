import { useState } from "react";

function Slider() {
    const [sliderValue, setSliderValue] = useState(1);

    return (
        <div className="employee-page slider-page">

            <h1>Slider</h1>

            <section className="slider-card">

                <label htmlFor="valueSlider">
                    Slider
                </label>

                <input
                    id="valueSlider"
                    type="range"
                    min="1"
                    max="100"
                    value={sliderValue}
                    onChange={(event) =>
                        setSliderValue(Number(event.target.value))
                    }
                />

                <p className="slider-current-value">
                    Current Slider Value: {sliderValue}
                </p>

            </section>

        </div>
    );
}

export default Slider;