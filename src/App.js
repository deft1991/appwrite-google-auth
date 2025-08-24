import React from "react";
import Auth from "./AuthService";

const App = () => {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Appwrite Google Auth Example</h1>
        <Auth />
      </header>
    </div>
  );
};

export default App;
