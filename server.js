const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.use(
  express.static(path.join(__dirname), {
    extensions: ['html'],
    index: 'index.html',
  })
);

app.listen(PORT, HOST, () => {
  console.log(`Static portfolio server listening on http://${HOST}:${PORT}`);
});
