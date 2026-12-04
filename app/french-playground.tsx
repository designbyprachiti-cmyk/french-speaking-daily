"use client";

import { useEffect, useState } from "react";

const phrases = ["Bonjour !", "Je m’appelle…", "Enchanté !", "J’habite en Inde."];
export default function FrenchPlayground() {
  const [phrase, setPhrase] = useState(0);
  const [letters, setLetters] = useState(0);
  const [name, setName] = useState("");
  const [tab, setTab] = useState(0);
  const [soundMessage, setSoundMessage] = useState("");
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => {
      if (letters < phrases[phrase].length) setLetters(letters + 1);
      else { setLetters(0); setPhrase((phrase + 1) % phrases.length); }
    }, letters < phrases[phrase].length ? 110 : 2200);
    return () => clearTimeout(timer);
  }, [letters, phrase]);
  const line = tab === 0 ? `Bonjour ! Je m’appelle ${name.trim() || "…"}.` : tab === 1 ? "J’habite en Inde." : "J’aime voyager.";
  function listen() {
    if (!("speechSynthesis" in window)) { setSoundMessage("Audio isn’t available in this browser. Try Chrome or Safari."); return; }
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(line.replace("…", "Camille"));
    speech.lang = "fr-FR";
    speech.rate = 0.8;
    speech.onerror = () => setSoundMessage("Audio couldn’t play. Please try again or check your device’s French voice settings.");
    setSoundMessage("Browser pronunciation preview");
    window.speechSynthesis.speak(speech);
  }
  return <div className="playground-wrap">
    <div className="floating-note" lang="fr">Un petit début. ♡</div>
    <div className="language-card">
      <div className="card-top"><span>YOUR FIRST LITTLE CONVERSATION</span><span className="tricolour"><i/><i/><i/></span></div>
      <div className="typed" lang="fr" aria-hidden="true"><span className="animated-word">{phrases[phrase].slice(0, letters) || "\u00a0"}</span><span className="still-word">Bonjour !</span><span className="cursor">|</span></div>
      <p className="card-intro">A little French. A little more you.</p>
      <div className="phrase-tabs" role="group" aria-label="Choose a French phrase">{["Your name", "Your home", "What you love"].map((label, index) => <button key={label} aria-pressed={tab === index} onClick={() => setTab(index)}>{label}</button>)}</div>
      <div className="phrase-content">
        {tab === 0 ? <label className="name-label">Start with your first name<input maxLength={35} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ananya" autoComplete="given-name" /></label> : <p className="phrase-hint">{tab === 1 ? "From India, with a little French." : "For the places you haven’t been. Yet."}</p>}
        <p className="your-french" lang="fr">{line}</p>
        <p className="translation">{tab === 0 ? `Hello! My name is ${name.trim() || "…"}.` : tab === 1 ? "I live in India." : "I love travelling."}</p>
      </div>
      <button className="listen-button" onClick={listen}><span aria-hidden="true">◖))</span> Hear it in French</button>
      <span className="sound-message" role="status">{soundMessage}</span>
      <div className="card-bottom"><span>A preview of what’s possible.</span><span>Made for beginners ✳</span></div>
    </div>
    <div className="handwritten">See? You’ve already started.</div>
  </div>;
}
