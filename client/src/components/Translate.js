import React, { useState } from "react";
import countries from "./data.js";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const Translate = ({ onTranslated }) => {
  const [fromText, setFromText] = useState("");
  const [toText, setToText] = useState("");
  const [fromLang, setFromLang] = useState("en-GB");
  const [toLang, setToLang] = useState("hi-IN");
  const [loading, setLoading] = useState(false);

  const handleTranslate = async () => {
    if (!fromText.trim()) return;
    setLoading(true);
    setToText("Translating...");

    try {
      const res = await fetch(
        `${API_URL}/api/translate?text=${encodeURIComponent(fromText)}&source=${fromLang}&target=${toLang}`
      );
      const data = await res.json();
      setToText(data.translatedText || "No translation found");
      if (data.translatedText && data.translatedText !== "No translation found") {
        onTranslated?.();
      }
    } catch (err) {
      setToText("Error in translation");
    } finally {
      setLoading(false);
    }
  };

  const handleExchange = () => {
    setFromText(toText);
    setToText(fromText);
    setFromLang(toLang);
    setToLang(fromLang);
  };

  const handleCopy = (text) => navigator.clipboard.writeText(text);

  const handleSpeak = (text, lang) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    speechSynthesis.speak(utterance);
  };

  return (
    <>
      <div className="above-container">
        <h1 className="above-container-content">Translate</h1>
      </div>

      <div className="container">
        <div className="wrapper">
          <div className="text-input">
            <textarea
              spellCheck="false"
              className="from-text"
              placeholder="Enter text"
              value={fromText}
              onChange={(e) => {
                setFromText(e.target.value);
                if (!e.target.value) setToText("");
              }}
            />
            <textarea
              spellCheck="false"
              className="to-text"
              placeholder="Translation"
              value={toText}
              readOnly
              disabled
            />
          </div>

          <ul className="controls">
            <li className="row from">
              <div className="icons">
                <i className="fas fa-volume-up" onClick={() => handleSpeak(fromText, fromLang)} />
                <i className="fas fa-copy" onClick={() => handleCopy(fromText)} />
              </div>
              <select value={fromLang} onChange={(e) => setFromLang(e.target.value)}>
                {Object.entries(countries).map(([code, name]) => (
                  <option key={code} value={code}>{name}</option>
                ))}
              </select>
            </li>

            <li className="exchange" onClick={handleExchange}>
              <i className="fas fa-exchange-alt" />
            </li>

            <li className="row to">
              <select value={toLang} onChange={(e) => setToLang(e.target.value)}>
                {Object.entries(countries).map(([code, name]) => (
                  <option key={code} value={code}>{name}</option>
                ))}
              </select>
              <div className="icons">
                <i className="fas fa-volume-up" onClick={() => handleSpeak(toText, toLang)} />
                <i className="fas fa-copy" onClick={() => handleCopy(toText)} />
              </div>
            </li>
          </ul>
        </div>

        <button onClick={handleTranslate} disabled={loading}>
          {loading ? "Translating..." : "Translate Text"}
        </button>
      </div>
    </>
  );
};

export default Translate;
