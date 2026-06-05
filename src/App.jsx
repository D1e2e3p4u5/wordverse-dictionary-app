import { useState } from "react";
import "./App.css";
import SearchBar from "./components/SearchBar";
import WordCharacterCard from "./components/WordCharacterCard";

function App() {
  const [data, setData] = useState(null);
  const [history, setHistory] = useState([]);

  const randomWords = [
    "galaxy",
    "dream",
    "future",
    "ocean",
    "wisdom",
    "computer",
    "happy",
  ];

  const searchWord = async (word) => {
    try {
      const res = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
      );

      const result = await res.json();

      if (!res.ok) throw new Error();

      setData(result[0]);

      setHistory((prev) => [
        word,
        ...prev.filter((w) => w !== word),
      ].slice(0, 5));
    } catch {
      alert("Word not found");
    }
  };

  const surpriseMe = () => {
    const random =
      randomWords[
        Math.floor(Math.random() * randomWords.length)
      ];

    searchWord(random);
  };

  return (
    <div className="app">
      <div className="bg1"></div>
      <div className="bg2"></div>

      <div className="container">
        <h1>🎭 WordVerse</h1>

        <p className="tagline">
          Where Every Word Has A Personality
        </p>

        <SearchBar onSearch={searchWord} />

        <button
          className="surprise-btn"
          onClick={surpriseMe}
        >
          🎲 Surprise Me
        </button>

        {data && <WordCharacterCard data={data} />}

        {history.length > 0 && (
          <div className="history">
            <h3>Recent Characters</h3>

            {history.map((item, index) => (
              <span key={index}>{item}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;