import React, { useState } from "react";

const navigation = [
  { id: "login", label: "Login", icon: "↗" },
  { id: "radio", label: "Radio", icon: "◉" },
  { id: "about", label: "About Us", icon: "ⓘ" },
];

const themes = [
  {
    id: "red",
    name: "Red",
    mood: "Bold & expressive",
  },
  {
    id: "green",
    name: "Green",
    mood: "Fresh & balanced",
  },
  {
    id: "blue",
    name: "Blue",
    mood: "Calm & focused",
  },
];

function App() {
  const [activePage, setActivePage] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isSignedIn, setIsSignedIn] = useState(
    () => sessionStorage.getItem("react-activity-user") === "admin",
  );
  const [message, setMessage] = useState("");
  const [selectedTheme, setSelectedTheme] = useState("blue");
  const currentTheme = themes.find((theme) => theme.id === selectedTheme) ?? themes[2];

  function signIn(event) {
    event.preventDefault();

    if (username.trim() === "admin" && password === "admin") {
      sessionStorage.setItem("react-activity-user", "admin");
      setIsSignedIn(true);
      setMessage("");
      return;
    }

    setMessage("Those details don't match. Try admin / admin.");
  }

  function signOut() {
    sessionStorage.removeItem("react-activity-user");
    setIsSignedIn(false);
    setUsername("");
    setPassword("");
    setActivePage("login");
    setMessage("");
  }

  function selectPage(page) {
    setActivePage(page);
    setMessage("");
  }

  return (
    <main className="page-shell" data-theme={selectedTheme}>
      <header className="topbar">
        <a className="brand" href="#home" onClick={() => selectPage("login")}>
          <span className="brand-mark" aria-hidden="true">M</span>
          <span>My React Application</span>
        </a>
        <div className="topbar-right">
          <span className="status-dot" aria-hidden="true" />
          <span>{isSignedIn ? "You’re signed in" : "Welcome"}</span>
          {isSignedIn && (
            <button className="sign-out" onClick={signOut}>Sign out</button>
          )}
        </div>
      </header>

      <section className="app-frame" aria-label="Application">
        <aside className="sidebar">
          <div className="sidebar-heading">MENU</div>
          <nav aria-label="Main navigation">
            {navigation.map((item) => (
              <button
                className={`nav-item ${activePage === item.id ? "active" : ""}`}
                key={item.id}
                onClick={() => selectPage(item.id)}
                aria-current={activePage === item.id ? "page" : undefined}
              >
                <span className="nav-icon" aria-hidden="true">{item.icon}</span>
                <span>{item.label}</span>
                {activePage === item.id && <span className="nav-arrow" aria-hidden="true">›</span>}
              </button>
            ))}
          </nav>
          <div className="sidebar-note">
            <span className="note-icon" aria-hidden="true">✦</span>
            <p>A little space to explore, listen, and learn.</p>
          </div>
        </aside>

        <section className="content">
          {activePage === "login" && (
            <div className="login-layout">
              <div className="welcome-panel">
                <span className="eyebrow">YOUR SPACE, YOUR PACE</span>
                <h1>{isSignedIn ? "Welcome back, Admin." : "Welcome aboard."}</h1>
                <p>
                  {isSignedIn
                    ? "You’re all set. Choose a section from the menu to get started."
                    : "Sign in to continue to your personal application space."}
                </p>
                <div className="welcome-art" aria-hidden="true">
                  <span className="art-orbit orbit-one" />
                  <span className="art-orbit orbit-two" />
                  <span className="art-spark spark-one">✦</span>
                  <span className="art-spark spark-two">✧</span>
                  <span className="art-card"><span /><span /><span /></span>
                </div>
              </div>

              <div className="form-panel">
                {isSignedIn ? (
                  <div className="signed-in-card">
                    <span className="success-icon" aria-hidden="true">✓</span>
                    <span className="eyebrow">SIGNED IN</span>
                    <h2>Hello, Admin</h2>
                    <p>Your application is ready. Pick a section from the menu whenever you’re ready.</p>
                    <button className="primary-button" onClick={() => selectPage("radio")}>
                      Explore the app <span aria-hidden="true">→</span>
                    </button>
                  </div>
                ) : (
                  <>
                    <span className="eyebrow">LET’S GET STARTED</span>
                    <h2>Sign in</h2>
                    <p className="form-intro">Enter your details below to access your account.</p>
                    <form onSubmit={signIn}>
                      <label htmlFor="username">Username</label>
                      <input
                        id="username"
                        name="username"
                        autoComplete="username"
                        placeholder="Enter your username"
                        value={username}
                        onChange={(event) => setUsername(event.target.value)}
                        required
                      />
                      <label htmlFor="password">Password</label>
                      <input
                        id="password"
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                      />
                      {message && <p className="form-message" role="alert">{message}</p>}
                      <button className="primary-button" type="submit">
                        Continue <span aria-hidden="true">→</span>
                      </button>
                    </form>
                    <p className="demo-hint">Demo access <span>admin</span> / <span>admin</span></p>
                  </>
                )}
              </div>
            </div>
          )}

          {activePage === "radio" && (
            <div className="info-page theme-page">
              <div className="theme-heading">
                <span className="eyebrow">MAKE IT YOURS</span>
                <h1>Choose your color.</h1>
                <p className="page-description">A little color goes a long way. Pick the accent that feels like you.</p>
              </div>
              <div className="theme-preview">
                <div className="preview-copy">
                  <span className="preview-kicker">YOUR CURRENT THEME</span>
                  <strong>{currentTheme.name}<span>.</span></strong>
                  <p>{currentTheme.mood}</p>
                </div>
                <div className="preview-art" aria-hidden="true">
                  <span className="preview-orbit" />
                  <span className="preview-orbit preview-orbit-two" />
                  <span className="preview-window">
                    <i /><i /><i />
                    <b /><b /><b />
                  </span>
                  <span className="preview-spark">✦</span>
                </div>
              </div>
              <div className="theme-section-heading">
                <span>Pick a palette</span>
                <small>3 colors</small>
              </div>
              <div className="theme-grid" role="radiogroup" aria-label="Choose an accent color">
                {themes.map((theme) => (
                  <label className="theme-choice" key={theme.id}>
                    <input
                      type="radio"
                      name="theme"
                      value={theme.id}
                      checked={selectedTheme === theme.id}
                      onChange={() => setSelectedTheme(theme.id)}
                    />
                    <span className={`theme-choice-card ${selectedTheme === theme.id ? "selected" : ""}`}>
                      <span className={`theme-swatch ${theme.id}`} aria-hidden="true">
                        {selectedTheme === theme.id && <span>✓</span>}
                      </span>
                      <span className="theme-choice-copy">
                        <strong>{theme.name}</strong>
                        <small>{theme.mood}</small>
                      </span>
                      <span className="theme-check" aria-hidden="true">✓</span>
                    </span>
                  </label>
                ))}
              </div>
              <p className="theme-footnote"><span aria-hidden="true">✦</span> Your selection updates the look of the whole app.</p>
            </div>
          )}

          {activePage === "about" && (
            <div className="info-page about-page">
              <span className="eyebrow">A NOTE FROM US</span>
              <h1>Simple by design.</h1>
              <p className="page-description">
                My React Application is a small, welcoming space built around the things that make a good day: a clear start, a little focus, and room to explore.
              </p>
              <div className="about-card">
                <span className="about-mark" aria-hidden="true">M</span>
                <div>
                  <strong>Made with care</strong>
                  <p>A React learning project with a friendly sign-in, a few listening moods, and a simple place to call home.</p>
                </div>
              </div>
              <button className="text-button" onClick={() => selectPage("login")}>
                Back to the welcome page <span aria-hidden="true">→</span>
              </button>
            </div>
          )}
        </section>
      </section>

      <footer className="footer">
        <span>Copyright © Nikhil Gangajaliya 2026</span>
        <span>Made for a brighter everyday <span className="footer-heart" aria-hidden="true">♥</span></span>
      </footer>
    </main>
  );
}

export default App;
