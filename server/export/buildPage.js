export function buildPage({ title, body, nav }) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>${title}</title>
  <link rel="stylesheet" href="./assets/style.css" />
</head>
<body>
  <header>
    <h1>${title}</h1>
    <nav>
      ${nav}
    </nav>
  </header>

  <main>
    ${body}
  </main>

  <footer>
    <p>&copy; ${new Date().getFullYear()}</p>
  </footer>
</body>
</html>
`;
}
