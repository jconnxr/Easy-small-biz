import { Routes, Route } from "react-router-dom";

export default function PreviewRouter({ Template, content, complexity }) {
  return (
    <Routes>
      <Route
        path="/"
        element={<Template content={content} complexity={complexity} page="home" />}
      />
      <Route
        path="/about"
        element={<Template content={content} complexity={complexity} page="about" />}
      />
      <Route
        path="/services"
        element={<Template content={content} complexity={complexity} page="services" />}
      />
      <Route
        path="/contact"
        element={<Template content={content} complexity={complexity} page="contact" />}
      />
    </Routes>
  );
}
