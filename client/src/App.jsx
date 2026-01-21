import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Landing from "./pages/Landing.jsx";
import Onboarding from "./pages/Onboarding.jsx";
import Editor from "./pages/Editor.jsx";

const App = () => (
  <Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/onboarding" element={<Onboarding />} />
    <Route path="/editor" element={<Editor />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default App;
