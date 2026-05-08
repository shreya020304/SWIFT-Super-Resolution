import React from "react";

import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";

import NavBar from "./components/nav";

import Home from "./pages/Home";

import AboutPage from "./pages/AboutPage";

import "./App.css";

function App() {

  return (

    <Router>

      <div className="app-container">

        {/* Navigation Bar */}

        <NavBar />

        {/* Routes */}

        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/about"
            element={<AboutPage />}
          />

        </Routes>

      </div>

    </Router>

  );

}

export default App;