import { useState } from "react";

function App() {
  const [text, setText] = useState("");

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const characters = text.length;

  return (
    <main>
      <h1>My Word Counter</h1>
      <textarea
        rows="10"
        cols="50"
        placeholder="Type or paste your text here"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p>Words: {words}</p>
      <p>Characters: {characters}</p>
    </main>
  );
}

export default App;
