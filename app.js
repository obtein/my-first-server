const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head><title>Benim Server</title></head>
      <body style="font-family: sans-serif; text-align: center; padding: 50px;">
        <h1>🚀 Merhaba Docker!</h1>
        <p>Bu sayfa Linux Mint üzerinde Docker container içinde çalışıyor.</p>
        <p>Zaman: ${new Date().toLocaleString('tr-TR')}</p>
        <p>Hostname: ${require('os').hostname()}</p>
      </body>
    </html>
  `);
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server çalışıyor: http://localhost:${PORT}`);
});
