import { useState } from "react";

function SearchBar({ onSearch }) {
  const [word, setWord] = useState("");

  const startVoice = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice search not supported");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;

      setWord(text);
      onSearch(text);
    };

    recognition.start();
  };

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Meet a new word..."
        value={word}
        onChange={(e) => setWord(e.target.value)}
        onKeyDown={(e) =>
          e.key === "Enter" && onSearch(word)
        }
      />

      <button onClick={() => onSearch(word)}>
        🔍
      </button>

      <button onClick={startVoice}>🎤</button>
    </div>
  );
}

export default SearchBar;