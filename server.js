/**
 * ADCETProject Hub - Centralized Intranet & Local Server
 * Zero external dependencies (uses native Node.js http, fs, path, os modules).
 * Enables seamless dynamic multi-user collaboration across any computer on the Intranet (LAN) or Internet.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const PORT = process.env.PORT || 8000;
const ROOT_DIR = __dirname;
const DATA_DIR = path.join(ROOT_DIR, 'data');
const DB_FILE = path.join(DATA_DIR, 'projects_db.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// MIME types dictionary
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

// Helper: Read central database
function readDatabase() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const content = fs.readFileSync(DB_FILE, 'utf8');
      return JSON.parse(content);
    }
  } catch (err) {
    console.error('Error reading database file:', err.message);
  }
  return null;
}

// Helper: Write central database
function writeDatabase(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error('Error writing database file:', err.message);
    return false;
  }
}

// Extract initial projects from shared.js if db doesn't exist
function getInitialSeedProjects() {
  try {
    const sharedPath = path.join(ROOT_DIR, 'shared.js');
    if (fs.existsSync(sharedPath)) {
      const content = fs.readFileSync(sharedPath, 'utf8');
      const startMarker = 'const INITIAL_SAMPLE_PROJECTS = [';
      const startIndex = content.indexOf(startMarker);
      if (startIndex !== -1) {
        let endIndex = content.indexOf('];', startIndex);
        if (endIndex !== -1) {
          const jsonStr = content.substring(startIndex + startMarker.length - 1, endIndex + 1);
          return JSON.parse(jsonStr);
        }
      }
    }
  } catch (e) {
    console.warn('Could not auto-extract seed projects from shared.js:', e.message);
  }
  return [];
}

// Initialize database file on startup if not present
let currentDB = readDatabase();
if (!currentDB || !Array.isArray(currentDB) || currentDB.length === 0) {
  const seed = getInitialSeedProjects();
  if (seed && seed.length > 0) {
    writeDatabase(seed);
    currentDB = seed;
    console.log(`[Database] Initialized with ${seed.length} seed capstone projects.`);
  } else {
    writeDatabase([]);
    currentDB = [];
  }
}

// Create HTTP server
const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = parsedUrl.pathname;

  // Set CORS headers for multi-system intranet / internet access
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // API ROUTING: Centralized Data Synchronization
  if (pathname === '/api/projects') {
    if (req.method === 'GET') {
      const data = readDatabase() || currentDB || [];
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, count: data.length, projects: data }));
      return;
    }

    if (req.method === 'POST') {
      let body = '';
      req.on('data', chunk => { body += chunk; });
      req.on('end', () => {
        try {
          const payload = JSON.parse(body);
          let projectsToSave = [];

          if (Array.isArray(payload)) {
            projectsToSave = payload;
          } else if (payload && Array.isArray(payload.projects)) {
            projectsToSave = payload.projects;
          } else if (payload && payload.id) {
            // Upsert single project
            const existing = readDatabase() || currentDB || [];
            const idx = existing.findIndex(p => p.id === payload.id);
            if (idx >= 0) {
              existing[idx] = payload;
            } else {
              existing.unshift(payload);
            }
            projectsToSave = existing;
          }

          if (writeDatabase(projectsToSave)) {
            currentDB = projectsToSave;
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ success: true, count: projectsToSave.length, message: 'Database synchronized successfully.' }));
          } else {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ success: false, message: 'Failed to write to central database.' }));
          }
        } catch (err) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, message: 'Invalid JSON payload: ' + err.message }));
        }
      });
      return;
    }
  }

  if (pathname === '/api/status') {
    const data = readDatabase() || [];
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'online',
      portal: 'ADCETProject Hub',
      projectCount: data.length,
      serverTime: new Date().toISOString()
    }));
    return;
  }

  // STATIC FILE ROUTING
  let relativePath = pathname;
  if (relativePath === '/' || relativePath === '') {
    relativePath = '/index.html';
  } else if (relativePath === '/dashboard') {
    relativePath = '/dashboard.html';
  } else if (relativePath === '/marks-entry') {
    relativePath = '/marks-entry.html';
  } else if (relativePath === '/hod-dashboard') {
    relativePath = '/hod-dashboard.html';
  }

  const safePath = path.normalize(path.join(ROOT_DIR, relativePath));
  if (!safePath.startsWith(ROOT_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('403 Forbidden');
    return;
  }

  fs.stat(safePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found');
      return;
    }

    const ext = path.extname(safePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    // Anti-cache header for rapid iterative development
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.writeHead(200, { 'Content-Type': contentType });

    const stream = fs.createReadStream(safePath);
    stream.pipe(res);
  });
});

// Detect network IPv4 interfaces for Intranet display
function getNetworkAddresses() {
  const interfaces = os.networkInterfaces();
  const addresses = [];
  for (const name of Object.keys(interfaces)) {
    for (const net of interfaces[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        addresses.push({ iface: name, ip: net.address });
      }
    }
  }
  return addresses;
}

server.listen(PORT, '0.0.0.0', () => {
  const ips = getNetworkAddresses();
  console.log('================================================================');
  console.log('       ADCETProject Hub - Centralized Intranet & Web Server     ');
  console.log('================================================================');
  console.log(`[Status] Server is running and listening on all network interfaces:`);
  console.log(`  > Local Machine Access:     http://localhost:${PORT}`);
  if (ips.length > 0) {
    ips.forEach(item => {
      console.log(`  > Intranet (LAN/WiFi):       http://${item.ip}:${PORT}  (${item.iface})`);
    });
  } else {
    console.log(`  > Intranet Access:          http://<YOUR-COMPUTER-IP>:${PORT}`);
  }
  console.log(`[Storage] Shared database location: ${DB_FILE}`);
  console.log('================================================================');
});
