
import { useState } from "react";

export default function HTMLFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [message, setMessage] = useState("");
  const [isValid, setIsValid] = useState(null);

  const formatHTML = () => {
    if (!input.trim()) {
      setMessage("Please enter some HTML code.");
      setOutput("");
      setIsValid(false);
      return;
    }

    try {
      const formatted = input
        .replace(/>\s*</g, "><")
        .replace(/</g, "\n<")
        .trim();

      const lines = formatted.split("\n");
      let indent = 0;
      const result = [];

      lines.forEach((line) => {
        const trimmed = line.trim();

        if (/^<\/.+>/.test(trimmed)) {
          indent = Math.max(indent - 1, 0);
        }

        result.push("  ".repeat(indent) + trimmed);

        if (
          /^<[^/!][^>]*[^/]?>$/.test(trimmed) &&
          !/^<(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)\b/i.test(trimmed)
        ) {
          indent++;
        }
      });

      setOutput(result.join("\n"));
      setMessage("HTML formatted successfully!");
      setIsValid(true);
    } catch {
      setMessage("Unable to format HTML.");
      setIsValid(false);
    }
  };

  const copyOutput = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setMessage("Formatted HTML copied successfully!");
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
    <div className="html-formatter">
      <h2>HTML Formatter</h2>

      <p>
        Beautify and organise your HTML code with clean indentation.
      </p>

      <label htmlFor="html-input">Input HTML</label>

      <textarea
        id="html-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Paste your HTML code here..."
        rows={12}
        spellCheck="false"
      />

      <div className="html-buttons">
        <button type="button" onClick={formatHTML}>
          Format HTML
        </button>

        <button type="button" onClick={clearFields}>
          Clear
        </button>
      </div>

      {message && (
        <p className={isValid ? "html-success" : "html-error"}>
          {message}
        </p>
      )}

      {output && (
        <div className="html-output">
          <label htmlFor="html-output">Formatted HTML</label>

          <textarea
            id="html-output"
            value={output}
            readOnly
            rows={12}
            spellCheck="false"
          />

          <button type="button" onClick={copyOutput}>
            Copy Formatted HTML
          </button>
        </div>
      )}
    </div>
  );
}