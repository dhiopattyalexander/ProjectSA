const http = require('http');
const fs = require('fs');
const path = require('path');

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.wav': 'audio/wav',
  '.mp4': 'video/mp4',
  '.woff': 'application/font-woff',
  '.ttf': 'application/font-ttf',
  '.eot': 'application/vnd.ms-fontobject',
  '.otf': 'application/font-otf',
  '.wasm': 'application/wasm',
  '.mp3': 'audio/mpeg',
  '.webp': 'image/webp'
};

const server = http.createServer((request, response) => {
  console.log('Request:', request.url);
  
  // URL cleanup
  let urlPath = request.url.split('?')[0];
  if (urlPath === '/') {
    urlPath = '/index.html';
  }

  // Prevent directory traversal
  urlPath = path.normalize(urlPath).replace(/^(\.\.[\/\\])+/, '');
  
  // Strip leading slash for path.join to work relative to cwd
  if (urlPath.startsWith('/') || urlPath.startsWith('\\')) {
    urlPath = urlPath.substring(1);
  }

  const filePath = path.join(process.cwd(), urlPath);
  const extname = String(path.extname(filePath)).toLowerCase();
  const contentType = mimeTypes[extname] || 'application/octet-stream';

  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === 'ENOENT') {
        console.error('Not found:', filePath);
        response.writeHead(404, { 'Content-Type': 'text/plain' });
        response.end('404 Not Found');
      } else {
        console.error('Server error:', error.code, filePath);
        response.writeHead(500);
        response.end('Sorry, check with the site admin for error: ' + error.code + ' ..\n');
      }
    } else {
      // Must NOT use utf-8 encoding here!
      response.writeHead(200, { 'Content-Type': contentType });
      response.end(content);
    }
  });
});

const PORT = 5173;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
