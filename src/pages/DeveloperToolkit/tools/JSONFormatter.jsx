import { useState } from "react";

export default function JSONFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [message, setMessage] = useState("");
  const [isValid, setIsValid] = useState(null);

  const formatJSON = () => {
    try {
      const parsedJSON = JSON.parse(input);
      const formattedJSON = JSON.stringify(parsedJSON, null, 2);

      setOutput(formattedJSON);
      setMessage("Valid JSON! Formatting successful.");
      setIsValid(true);
    } catch (error) {
      setOutput("");
      setMessage(`Invalid JSON: ${error.message}`);
      setIsValid(false);
    }
  };

  const clearFields = () => {
    setInput("");
    setOutput("");
    setMessage("");
    setIsValid(null);
  };

  const copyOutput = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setMessage("Formatted JSON copied successfully!");
    } catch {
      setMessage("Unable to copy. Please copy the output manually.");
    }
  };

  return (
    <div className="json-formatter">
      <h2>JSON Formatter</h2>

      <p>
        Format, beautify, and validate your JSON data instantly.
      </p>

      <label htmlFor="json-input">Input JSON</label>

      <textarea
        id="json-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder='Paste your JSON here...'
        rows={10}
      />

      <div className="json-buttons">
        <button onClick={formatJSON}>
          Format JSON
        </button>

        <button onClick={clearFields}>
          Clear
        </button>
      </div>

      {message && (
        <p className={isValid ? "json-success" : "json-error"}>
          {message}
        </p>
      )}

      {output && (
        <div className="json-output">
          <label htmlFor="json-output">Formatted JSON</label>

          <textarea
            id="json-output"
            value={output}
            readOnly
            rows={10}
          />

          <button onClick={copyOutput}>
            Copy Formatted JSON
          </button>
        </div>
      )}
    </div>
  );
}