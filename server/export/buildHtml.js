export default function buildHtml(business, content) {
  return `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <title>${business.name}</title>
    <style>
      body { font-family: Arial; padding: 40px; }
      h1 { margin-bottom: 10px; }
    </style>
  </head>
  <body>
    <h1>${content.hero?.headline || business.name}</h1>
    <p>${content.hero?.subtext || ""}</p>
  </body>
</html>
`;
}
