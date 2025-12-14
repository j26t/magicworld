import React from "react";
import Home from "./pages/Home";
import VideoCall from "./pages/VideoCall";
import VoiceCall from "./pages/VoiceCall";
import Recorder from "./pages/Recorder";
import Chat from "./pages/Chat";
import Marketplace from "./pages/Marketplace";
import Profile from "./pages/Profile";

import { useState } from "react";

export default function App() {
  const [route, setRoute] = useState<"home" | "video" | "voice" | "record" | "chat" | "market" | "profile">("home");

  return (
    <div className="app">
      <header className="app-header">
        <img src="/logo.png" alt="Magic World" className="logo" />
        <h1>Magic World</h1>
      </header>

      <main className="app-main">
        {route === "home" && <Home onNavigate={setRoute} />}
        {route === "video" && <VideoCall onBack={() => setRoute("home")} />}
        {route === "voice" && <VoiceCall onBack={() => setRoute("home")} />}
        {route === "record" && <Recorder onBack={() => setRoute("home")} />}
        {route === "chat" && <Chat onBack={() => setRoute("home")} />}
        {route === "market" && <Marketplace onBack={() => setRoute("home")} />}
        {route === "profile" && <Profile onBack={() => setRoute("home")} />}
      </main>

      <footer className="app-footer">© {new Date().getFullYear()} Magic World</footer>
    </div>
  );
}