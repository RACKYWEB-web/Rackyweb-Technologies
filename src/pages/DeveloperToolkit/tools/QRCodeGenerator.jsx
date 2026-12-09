import { useState } from "react";
import QRCode from "qrcode";

export default function QRCodeGenerator() {
  const [input, setInput] = useState("");
  const [qrCode, setQrCode] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const generateQRCode = async () => {
    const value = input.trim();

    if (!value) {
      setMessage("Please enter text or a website URL.");
      setQrCode("");
      return;
    }

    if (value.length > 2000) {
      setMessage("Input is too long. Maximum 2,000 characters.");
      setQrCode("");
      return;
    }

    setLoading(true);
    setMessage("");
    setQrCode("");

    try {
      const generatedCode = await QRCode.toDataURL(value, {
        errorCorrectionLevel: "H",
        margin: 4,
        width: 400,
        type: "image/png",
        color: {
          dark: "#000000",
          light: "#FFFFFF",
        },
      });

      setQrCode(generatedCode);
      setMessage("QR Code generated successfully!");
    } catch {
      setMessage("Unable to generate QR Code. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const downloadQRCode = () => {
    if (!qrCode) return;

    const link = document.createElement("a");
    link.href = qrCode;
    link.download = "rackyweb-qr-code.png";
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const clearFields = () => {
    setInput("");
    setQrCode("");
    setMessage("");
  };

  return (
    <div className="qr-generator">
      <h2>QR Code Generator</h2>

      <p>
        Generate QR codes for websites, text, and other information instantly.
      </p>

      <label htmlFor="qr-input">Enter Text or Website URL</label>

      <textarea
        id="qr-input"
        value={input}
        onChange={(event) => {
          setInput(event.target.value);
          setMessage("");
        }}
        placeholder="Enter your text or website URL..."
        maxLength={2000}
        rows={5}
      />

      <p>{input.length}/2000 characters</p>

      <div className="qr-buttons">
        <button onClick={generateQRCode} disabled={loading}>
          {loading ? "Generating..." : "Generate QR Code"}
        </button>

        <button onClick={clearFields}>
          Clear
        </button>
      </div>

      {message && (
        <p role="status" aria-live="polite">
          {message}
        </p>
      )}

      {qrCode && (
        <div className="qr-result">
          <h3>Your QR Code</h3>

          <img
            src={qrCode}
            alt="Generated QR Code"
            width="300"
            height="300"
          />

          <button onClick={downloadQRCode}>
            Download QR Code
          </button>
        </div>
      )}
    </div>
  );
}