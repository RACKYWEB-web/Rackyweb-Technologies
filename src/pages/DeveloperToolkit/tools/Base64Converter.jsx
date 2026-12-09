
import { useState } from "react";

export default function Base64Converter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [message, setMessage] = useState("");
  const [mode, setMode] = useState("encode");
  const [isValid, setIsValid] = useState(null);

  const encodeBase64 = (text) => {
    const bytes = new TextEncoder().encode(text);
    let binary = "";

    bytes.forEach((byte) => {
      binary += String.fromCharCode(byte);
    });

    return btoa(binary);
  };

  const decodeBase64 = (value) => {
    const binary = atob(value.replace(/\s/g, ""));
    const bytes = Uint8Array.from(binary, (char) =>
      char.charCodeAt(0)
    );

    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  };

  const convertText = () => {
    if (!input.trim()) {
      setOutput("");
      setMessage("Please enter some text first.");
      setIsValid(false);
      return;
    }

    try {
      const result =
        mode === "encode"
          ? encodeBase64(input)
          : decodeBase64(input);

      setOutput(result);
      setMessage(
        mode === "encode"
          ? "Text encoded successfully!"
          : "Base64 decoded successfully!"
      );
      setIsValid(true);
    } catch {
      setOutput("");
      setMessage("Invalid Base64 input. Please check your text.");
      setIsValid(false);
    }
  };

  const copyOutput = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setMessage("Result copied successfully!");
    } catch {
      setMessage("Copy failed. Please copy the result manually.");
    }
  };

  const clearFields = () => {
    setInput("");
    setOutput("");
    setMessage("");
    setIsValid(null);
  };

  return (
    <div className="base64-converter">
      <h2>Base64 Converter</h2>

      <p>
        Encode text into Base64 or decode Base64 back into readable text.
      </p>

      <div className="base64-modes">
        <button
          type="button"
          className={mode === "encode" ? "active" : ""}
          onClick={() => {
            setMode("encode");
            clearFields();
          }}
        >
          Encode
        </button>

        <button
          type="button"
          className={mode === "decode" ? "active" : ""}
          onClick={() => {
            setMode("decode");
            clearFields();
          }}
        >
          Decode
        </button>
      </div>

      <label htmlFor="base64-input">
        {mode === "encode" ? "Enter Your Text" : "Enter Base64 Text"}
      </label>

      <textarea
        id="base64-input"
        value={input}
        onChange={(e) => {
          setInput(e.target.value);
          setMessage("");
        }}
        placeholder={
          mode === "encode"
            ? "Enter text to encode..."
            : "Paste Base64 text to decode..."
        }
        rows={10}
        spellCheck="false"
      />

      <div className="base64-buttons">
        <button type="button" onClick={convertText}>
          {mode === "encode" ? "Encode Text" : "Decode Text"}
        </button>

        <button type="button" onClick={clearFields}>
          Clear
        </button>
      </div>

      {message && (
        <p
          className={isValid ? "base64-success" : "base64-error"}
          role="status"
          aria-live="polite"
        >
          {message}
        </p>
      )}

      {output && (
        <div className="base64-output">
          <label htmlFor="base64-output">Conversion Result</label>

          <textarea
            id="base64-output"
            value={output}
            readOnly
            rows={10}
            spellCheck="false"
          />

          <button type="button" onClick={copyOutput}>
            Copy Result
          </button>
        </div>
      )}
    </div>
  );
}