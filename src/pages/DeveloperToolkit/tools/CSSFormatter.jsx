
import { useState } from "react";

export default function CSSFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [message, setMessage] = useState("");
  const [isValid, setIsValid] = useState(null);

  const formatCSS = () => {
    if (!input.trim()) {
      setMessage("Please enter some CSS code.");
      setOutput("");
      setIsValid(false);
      return;
    }

    try {
      const formatted = input
        .replace(/\/\*[\s\S]*?\*\//g, (comment) => comment)
        .replace(/\s*{\s*/g, " {\n  ")
        .replace(/\s*;\s*/g, ";\n  ")
        .replace(/\s*}\s*/g, "\n}\n\n")
        .replace(/\s*,\s*/g, ", ")
        .replace(/:\s*/g, ": ")
        .replace(/[ \t]+\n/g, "\n")
        .replace(/\n{3,}/g, "\n\n")
        .trim();

      setOutput(formatted);
      setMessage("CSS formatted successfully!");
      setIsValid(true);
    } catch {
      setMessage("Unable to format CSS.");
      setIsValid(false);
    }
  };

  const copyOutput = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setMessage("Formatted CSS copied successfully!");
    } catch {
      setMessage("Unable to copy. Please copy manually.");
    }
  };

  const clearFields = () => {
    setInput("");
    setOutput("");
    setMessage("");
    setIsValid(null);
  };

  return (
    <div className="css-formatter">
      <h2>CSS Formatter</h2>

      <p>
        Beautify and organise your CSS code with clean spacing and indentation.
      </p>

      <label htmlFor="css-input">Input CSS</label>

      <textarea
        id="css-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Paste your CSS code here..."
        rows={12}
        spellCheck="false"
      />

      <div className="css-buttons">
        <button type="button" onClick={formatCSS}>
          Format CSS
        </button>

        <button type="button" onClick={clearFields}>
          Clear
        </button>
      </div>

      {message && (
        <p className={isValid ? "css-success" : "css-error"} role="status">
          {message}
        </p>
      )}

      {output && (
        <div className="css-output">
          <label htmlFor="css-output">Formatted CSS</label>

          <textarea
            id="css-output"
            value={output}
            readOnly
            rows={12}
            spellCheck="false"
          />

          <button type="button" onClick={copyOutput}>
            Copy Formatted CSS
          </button>
        </div>
      )}
    </div>
  );
}