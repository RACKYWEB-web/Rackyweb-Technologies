
import { useState } from "react";

export default function WordCounter() {
  const [text, setText] = useState("");

  const words = text.trim()
    ? text.trim().split(/\s+/).length
    : 0;

  const characters = text.length;
  const charactersWithoutSpaces = text.replace(/\s/g, "").length;
  const sentences = text.trim()
    ? (text.match(/[.!?]+(?=\s|$)/g) || []).length
    : 0;

  const paragraphs = text.trim()
    ? text.trim().split(/\n\s*\n/).length
    : 0;

  const readingTime = Math.ceil(words / 200);

  return (
    <div className="word-counter">
      <h2>Word Counter</h2>

      <p>
        Count words, characters, sentences, paragraphs,
        and estimate your reading time instantly.
      </p>

      <label htmlFor="word-counter-input">
        Enter or Paste Your Text
      </label>

      <textarea
        id="word-counter-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Start typing or paste your text here..."
        rows={12}
      />

      <div className="word-counter-stats">
        <div className="word-counter-stat">
          <span>Words</span>
          <strong>{words}</strong>
        </div>

        <div className="word-counter-stat">
          <span>Characters</span>
          <strong>{characters}</strong>
        </div>

        <div className="word-counter-stat">
          <span>Characters Without Spaces</span>
          <strong>{charactersWithoutSpaces}</strong>
        </div>

        <div className="word-counter-stat">
          <span>Sentences</span>
          <strong>{sentences}</strong>
        </div>

        <div className="word-counter-stat">
          <span>Paragraphs</span>
          <strong>{paragraphs}</strong>
        </div>

        <div className="word-counter-stat">
          <span>Reading Time</span>
          <strong>{readingTime} min</strong>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setText("")}
      >
        Clear Text
      </button>
    </div>
  );
}