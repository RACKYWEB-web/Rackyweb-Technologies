
import React, { useState } from "react";

import QRCodeGenerator from "./tools/QRCodeGenerator.jsx";
import JSONFormatter from "./tools/JSONFormatter.jsx";
import PasswordGenerator from "./tools/PasswordGenerator.jsx";
import ColourPicker from "./tools/ColourPicker.jsx";
import WordCounter from "./tools/WordCounter.jsx";
import HTMLFormatter from "./tools/HTMLFormatter.jsx";
import CSSFormatter from "./tools/CSSFormatter.jsx";
import Base64Converter from "./tools/Base64Converter.jsx";

import "./DeveloperToolkit.css";

const tools = [
  {
    name: "JSON Formatter",
    description: "Format and validate JSON data.",
    icon: "📋",
    category: "Developer",
    id: "json",
  },
  {
    name: "QR Code Generator",
    description: "Generate QR codes from text and links.",
    icon: "▦",
    category: "Utility",
    id: "qr",
  },
  {
    name: "Password Generator",
    description: "Create strong random passwords.",
    icon: "🔐",
    category: "Security",
    id: "password",
  },
  {
    name: "Colour Picker",
    description: "Choose HEX and RGB colours.",
    icon: "🎨",
    category: "Design",
    id: "colour",
  },
  {
    name: "Word Counter",
    description: "Count words and characters.",
    icon: "📝",
    category: "Utility",
    id: "word",
  },
  {
    name: "HTML Formatter",
    description: "Format and organise HTML code.",
    icon: "🌐",
    category: "Developer",
    id: "html",
  },
  {
    name: "CSS Formatter",
    description: "Clean and organise CSS code.",
    icon: "🎯",
    category: "Developer",
    id: "css",
  },
  {
    name: "Base64 Converter",
    description: "Encode and decode text.",
    icon: "🔄",
    category: "Developer",
    id: "base64",
  },
];

export default function DeveloperToolkit() {
  const [search, setSearch] = useState("");
  const [activeTool, setActiveTool] = useState(null);

  const filteredTools = tools.filter((tool) =>
    tool.name.toLowerCase().includes(search.toLowerCase())
  );

  const renderActiveTool = () => {
    switch (activeTool) {
      case "json":
        return <JSONFormatter />;

      case "qr":
        return <QRCodeGenerator />;

      case "password":
        return <PasswordGenerator />;

      case "colour":
        return <ColourPicker />;

      case "word":
        return <WordCounter />;

      case "html":
        return <HTMLFormatter />;

      case "css":
        return <CSSFormatter />;

      case "base64":
        return <Base64Converter />;

      default:
        return null;
    }
  };

  return (
    <main className="racky-toolkit">
      <section className="toolkit-hero">
        <span className="toolkit-label">
          RACKYWEB TECHNOLOGIES
        </span>

        <h1>Your Free Developer Toolkit</h1>

        <p>
          Powerful online tools to help you code,
          create and work smarter.
        </p>

        <input
          type="text"
          placeholder="Search developer tools..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      {activeTool ? (
        <section className="toolkit-content">
          <button
            type="button"
            onClick={() => setActiveTool(null)}
            className="toolkit-back"
          >
            ← Back to All Tools
          </button>

          {renderActiveTool()}
        </section>
      ) : (
        <section className="toolkit-content">
          <h2>Explore Our Tools</h2>

          <div className="toolkit-grid">
            {filteredTools.map((tool) => (
              <article
                className="toolkit-card"
                key={tool.id}
              >
                <div className="toolkit-icon">
                  {tool.icon}
                </div>

                <span className="toolkit-category">
                  {tool.category}
                </span>

                <h3>{tool.name}</h3>

                <p>{tool.description}</p>

                <button
                  type="button"
                  onClick={() => setActiveTool(tool.id)}
                >
                  Explore Tool →
                </button>
              </article>
            ))}
          </div>

          {filteredTools.length === 0 && (
            <p className="toolkit-empty">
              No tools found. Try another search.
            </p>
          )}
        </section>
      )}

      <footer className="toolkit-footer">
        <h3>Rackyweb Developer Toolkit</h3>

        <p>
          Free Tools. Smarter Work. Better Development.
        </p>

        <span>
          Powered by Rackyweb Technologies
        </span>
      </footer>
    </main>
  );
}
