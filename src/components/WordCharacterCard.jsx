function WordCharacterCard({ data }) {
  const word = data.word;

  const meaning =
    data.meanings?.[0]?.definitions?.[0]
      ?.definition;

  const types = [
  ...new Set(
    data.meanings?.map(
      (item) => item.partOfSpeech
    )
  ),
].join(", ");

  const audio =
    data.phonetics?.find((p) => p.audio)
      ?.audio;

  const getEmoji = (word) => {
    const w = word.toLowerCase();

    if (w.includes("happy")) return "😄";
    if (w.includes("computer")) return "🤖";
    if (w.includes("love")) return "❤️";
    if (w.includes("book")) return "📚";
    if (w.includes("fire")) return "🔥";
    if (w.includes("dream")) return "💭";
    if (w.includes("ocean")) return "🌊";

    return "✨";
  };

  const intro = `Hello! I am ${word}. My personality type is ${types}. ${meaning}`;

  const speakIntro = () => {
    const speech =
      new SpeechSynthesisUtterance(intro);

    speechSynthesis.speak(speech);
  };

  const playAudio = () => {
    if (audio) {
      new Audio(audio).play();
    }
  };

  return (
    <div className="character-card">
      <div className="emoji">
        {getEmoji(word)}
      </div>

      <h2>{word.toUpperCase()}</h2>

     <p className="phonetic">
   {data.phonetic || data.phonetics?.find(p => p.text)?.text || "Not Available"}
</p>

     <p className="quote">
  Hello Human! I'm {word}
</p>

      <div className="stats">
        <div>
          <h4>⚡ Letter Count</h4>
          <p>{word.length}</p>
        </div>

        <div>
          <h4>🎭 Type</h4>
          <p>{types}</p>
        </div>

        <div>
          <h4>📖 Meanings</h4>
          <p>{data.meanings.length}</p>
        </div>
      </div>

      <p className="meaning">
        {meaning}
      </p>

      <div className="buttons">
        <button onClick={playAudio}>
          🔊 Hear Me
        </button>

        <button onClick={speakIntro}>
          🗣 Introduce Yourself
        </button>
      </div>
    </div>
  );
}

export default WordCharacterCard;
