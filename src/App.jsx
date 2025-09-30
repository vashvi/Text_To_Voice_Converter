import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState(null);
  const [rate, setRate] = useState(1);
  const [pitch, setPitch] = useState(1);
  const synth = window.speechSynthesis;

  useEffect(() => {
    // Load voices
    const loadVoices = () => {
      const availableVoices = synth.getVoices();
      setVoices(availableVoices);
      if (availableVoices.length > 0) setSelectedVoice(availableVoices[0].name);
    };

    loadVoices();
    synth.onvoiceschanged = loadVoices;
  }, [synth]);

  const handleSpeak = () => {
    if (synth.speaking) {
      synth.cancel();
    }
    if (text !== "") {
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = rate;
      utter.pitch = pitch;

      const voice = voices.find((v) => v.name === selectedVoice);
      if (voice) utter.voice = voice;

      synth.speak(utter);
    }
  };

  const handleStop = () => synth.cancel();

  const getSliderBackground = (value, min, max) => {
    const percent = ((value - min) / (max - min)) * 100;
    return `linear-gradient(90deg, #ffb347 ${percent}%, #232526 ${percent}%)`;
  };

  return (
    <div className="container">
      <h1>🔊 Text to Voice Converter</h1>
      <textarea
        rows="6"
        placeholder="Type or paste text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <label>
        Voice:
        <select
          value={selectedVoice || ""}
          onChange={(e) => setSelectedVoice(e.target.value)}
        >
          {voices.map((voice, index) => (
            <option key={index} value={voice.name}>
              {voice.name} ({voice.lang})
            </option>
          ))}
        </select>
      </label>

      <div className="slider-group">
        <label className="slider-label">
          Rate: <span className="slider-value">{rate}</span>
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            className="rate-slider"
            style={{ background: getSliderBackground(rate, 0.5, 2) }}
          />
        </label>
      </div>

      <div className="slider-group">
        <label className="slider-label">
          Pitch: <span className="slider-value">{pitch}</span>
          <input
            type="range"
            min="0"
            max="2"
            step="0.1"
            value={pitch}
            onChange={(e) => setPitch(e.target.value)}
            className="pitch-slider"
            style={{ background: getSliderBackground(pitch, 0, 2) }}
          />
        </label>
      </div>

      <div className="buttons">
        <button onClick={handleSpeak}>▶ Speak</button>
        <button onClick={handleStop}>⏹ Stop</button>
      </div>
    </div>
  );
}

export default App;