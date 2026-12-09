import { useState } from "react";

export default function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowercase] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const generatePassword = () => {
    let characters = "";

    if (uppercase) characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (lowercase) characters += "abcdefghijklmnopqrstuvwxyz";
    if (numbers) characters += "0123456789";
    if (symbols) characters += "!@#$%^&*()_+-=[]{}?";

    if (!characters) {
      setMessage("Select at least one character type.");
      setPassword("");
      return;
    }

    const randomValues = new Uint32Array(length);
    const limit = Math.floor(4294967296 / characters.length) * characters.length;

    let result = "";

    while (result.length < length) {
      const remaining = length - result.length;
      const values = new Uint32Array(remaining * 2);
      crypto.getRandomValues(values);

      for (const value of values) {
        if (value >= limit) continue;

        result += characters[value % characters.length];

        if (result.length === length) break;
      }
    }

    setPassword(result);
    setMessage("Strong password generated successfully!");
  };

  const copyPassword = async () => {
    if (!password) return;

    try {
      await navigator.clipboard.writeText(password);
      setMessage("Password copied successfully!");
    } catch {
      setMessage("Copy failed. Please copy it manually.");
    }
  };

  return (
    <div className="password-generator">
      <h2>Password Generator</h2>
      <p>Generate strong random passwords to protect your accounts.</p>

      <div className="password-length">
        <label htmlFor="password-length">
          Password Length: <strong>{length}</strong>
        </label>

        <input
          id="password-length"
          type="range"
          min="8"
          max="64"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
        />
      </div>

      <div className="password-options">
        <label>
          <input type="checkbox" checked={uppercase} onChange={(e) => setUppercase(e.target.checked)} />
          Uppercase Letters (A-Z)
        </label>

        <label>
          <input type="checkbox" checked={lowercase} onChange={(e) => setLowercase(e.target.checked)} />
          Lowercase Letters (a-z)
        </label>

        <label>
          <input type="checkbox" checked={numbers} onChange={(e) => setNumbers(e.target.checked)} />
          Numbers (0-9)
        </label>

        <label>
          <input type="checkbox" checked={symbols} onChange={(e) => setSymbols(e.target.checked)} />
          Symbols (!@#$)
        </label>
      </div>

      <button type="button" onClick={generatePassword}>
        Generate Password
      </button>

      {password && (
        <div className="password-result">
          <input type="text" value={password} readOnly aria-label="Generated password" />
          <button type="button" onClick={copyPassword}>Copy Password</button>
        </div>
      )}

      {message && <p role="status" aria-live="polite">{message}</p>}
    </div>
  );
}