const http = require("http");

const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Full Stack Engineer</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
      background: #0a0a0a;
      color: #fafafa;
      padding: 2rem;
    }

    .card {
      max-width: 520px;
      width: 100%;
      background: #111111;
      border: 1px solid #1f1f1f;
      border-radius: 12px;
      padding: 3rem 2.5rem;
      text-align: center;
      box-shadow: 0 24px 48px rgba(0, 0, 0, 0.5);
      animation: fadeIn 0.8s ease-out;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .badge {
      display: inline-block;
      font-size: 0.75rem;
      font-weight: 500;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: #737373;
      background: #1a1a1a;
      border: 1px solid #262626;
      border-radius: 999px;
      padding: 0.4rem 1rem;
      margin-bottom: 1.5rem;
    }

    h1 {
      font-size: 2rem;
      font-weight: 600;
      line-height: 1.3;
      margin-bottom: 1rem;
      color: #fafafa;
      letter-spacing: -0.02em;
    }

    p {
      font-size: 1.05rem;
      line-height: 1.7;
      color: #737373;
      margin-bottom: 2rem;
    }

    .stack {
      display: flex;
      flex-wrap: wrap;
      gap: 0.6rem;
      justify-content: center;
    }

    .stack span {
      font-size: 0.85rem;
      padding: 0.45rem 0.9rem;
      border-radius: 6px;
      background: #1a1a1a;
      border: 1px solid #262626;
      color: #a3a3a3;
    }

    .dot {
      width: 6px;
      height: 6px;
      background: #525252;
      border-radius: 50%;
      display: inline-block;
      margin-right: 0.4rem;
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.4; }
    }

    .status {
      margin-top: 2rem;
      font-size: 0.85rem;
      color: #525252;
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="badge">En camino</div>
    <h1>Full Stack Engineer</h1>
    <p>Construyendo habilidades en frontend y backend. Este servidor corre con Node.js y responde con HTML puro.</p>
    <div class="stack">
      <span>HTML</span>
      <span>CSS</span>
      <span>JavaScript</span>
      <span>Node.js</span>
    </div>
    <p class="status"><span class="dot"></span>Servidor activo en puerto 3000</p>
  </div>
</body>
</html>`;

http.createServer(function (req, res) {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(html);
}).listen(3000);

console.log("Server started on port 3000");
