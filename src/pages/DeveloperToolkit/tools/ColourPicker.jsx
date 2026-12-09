import { useState } from "react";

export default function ColourPicker() {
  const [colour, setColour] = useState("#6FA3FF");
  const [message, setMessage] = useState("");

  const hexToRGB = (hex) => {
    const value = hex.replace("#", "");

    const r = parseInt(value.substring(0, 2), 16);
    const g = parseInt(value.substring(2, 4), 16);
    const b = parseInt(value.substring(4, 6), 16);

    return `rgb(${r}, ${g}, ${b})`;
  };

  const copyColour = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
      setMessage(`${value} copied successfully!`);
    } catch {
      setMessage("Copy failed. Please copy the value manually.");
    }
  };

  return (
    <div className="colour-picker">
      <h2>Colour Picker</h2>

      <p>
        Choose a colour, explore its values, and copy HEX or RGB codes
        for your projects.
      </p>

      <label htmlFor="colour-input">
        Select Your Colour
      </label>

      <div className="colour-picker-display">
        <input
          id="colour-input"
          type="color"
          value={colour}
          onChange={(e) => {
            setColour(e.target.value.toUpperCase());
            setMessage("");
          }}
        />

        <div
          className="colour-preview"
          style={{ backgroundColor: colour }}
        />
      </div>

      <div className="colour-values">
        <div className="colour-value-box">
          <label>HEX</label>

          <div className="colour-value">
            <input
              type="text"
              value={colour}
              readOnly
            />

            <button
              type="button"
              onClick={() => copyColour(colour)}
            >
              Copy
            </button>
          </div>
        </div>

        <div className="colour-value-box">
          <label>RGB</label>

          <div className="colour-value">
            <input
              type="text"
              value={hexToRGB(colour)}
              readOnly
            />

            <button
              type="button"
              onClick={() => copyColour(hexToRGB(colour))}
            >
              Copy
            </button>
          </div>
        </div>
      </div>

      {message && (
        <p role="status" aria-live="polite">
          {message}
        </p>
      )}
    </div>
  );
}