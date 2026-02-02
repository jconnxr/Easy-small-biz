import fs from "fs";
import path from "path";
import { buildPage } from "./buildPage.js";

export default function buildSite({ business, content, outDir }) {
  const nav = `
    <a href="index.html">Home</a>
    <a href="about.html">About</a>
    <a href="services.html">Services</a>
    <a href="contact.html">Contact</a>
  `;

  fs.mkdirSync(path.join(outDir, "assets"), { recursive: true });

  // Shared CSS
  fs.writeFileSync(
    path.join(outDir, "assets/style.css"),
    `
body { font-family: Arial, sans-serif; margin: 0; padding: 0; }
header { background: #111; color: white; padding: 20px; }
nav a { color: white; margin-right: 15px; text-decoration: none; }
main { padding: 40px; }
footer { background: #f5f5f5; padding: 20px; text-align: center; }
`
  );

  // Home
  fs.writeFileSync(
    path.join(outDir, "index.html"),
    buildPage({
      title: content.hero?.headline || business.name,
      nav,
      body: `<p>${content.hero?.subtext || ""}</p>`,
    })
  );

  // About
  fs.writeFileSync(
    path.join(outDir, "about.html"),
    buildPage({
      title: "About Us",
      nav,
      body: `<p>${content.about?.body || "About our business."}</p>`,
    })
  );

  // Services / Menu
  const services = (content.services || [])
    .map((s) => `<li>${s}</li>`)
    .join("");

  fs.writeFileSync(
    path.join(outDir, "services.html"),
    buildPage({
      title: "Our Services",
      nav,
      body: `<ul>${services}</ul>`,
    })
  );

  // Contact
  fs.writeFileSync(
    path.join(outDir, "contact.html"),
    buildPage({
      title: "Contact",
      nav,
      body: `
        <p>Phone: ${content.contact?.phone || "—"}</p>
        <p>Address: ${content.contact?.address || "—"}</p>
      `,
    })
  );
}
