const WebSocket = require('ws');
const http = require('http');
const fs = require('fs');
const path = require('path');

// Buat HTTP server untuk serve file HTML
const server = http.createServer((req, res) => {
    if (req.url === '/' || req.url === '/index.html') {
        fs.readFile(path.join(__dirname, 'index.html'), (err, data) => {
            if (err) {
                res.writeHead(500);
                res.end('Error loading page');
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
        });
    }
});

// Buat WebSocket server
const wss = new WebSocket.Server({ server });

// Simpan daftar client yang terhubung
const clients = new Set();

wss.on('connection', (ws, req) => {
    // Tambahkan client baru
    clients.add(ws);
    console.log(`Client terhubung. Total: ${clients.size}`);
    
    // Kirim pesan selamat datang
    ws.send(JSON.stringify({
        type: 'system',
        message: `Selamat datang! Ada ${clients.size} user online.`,
        timestamp: new Date().toISOString()
    }));
    
    // Broadcast ke semua client bahwa ada user baru
    broadcast({
        type: 'system',
        message: 'User baru bergabung ke chat',
        timestamp: new Date().toISOString()
    }, ws);
    
    // Handle pesan masuk
    ws.on('message', (data) => {
        try {
            const message = JSON.parse(data);
            
            // --- KODE BARU: Tangkap sinyal 'ping' dan balas dengan 'pong' ---
            // Ini akan mencegah munculnya pesan kosong setiap 5 detik
            if (message.type === 'ping') {
                ws.send(JSON.stringify({ type: 'pong' }));
                return; 
            }
            // ----------------------------------------------------------------

            console.log('Pesan diterima:', message);
            
            // Broadcast pesan ke semua client
            broadcast({
                type: 'chat',
                username: message.username,
                message: message.message,
                timestamp: new Date().toISOString()
            });
        } catch (e) {
            console.error('Error parsing message:', e);
        }
    });
    
    // Handle disconnect
    ws.on('close', () => {
        clients.delete(ws);
        console.log(`Client disconnect. Total: ${clients.size}`);
        
        broadcast({
            type: 'system',
            message: 'Seorang user meninggalkan chat',
            timestamp: new Date().toISOString()
        });
    });
    
    // Handle error
    ws.on('error', (error) => {
        console.error('WebSocket error:', error);
        clients.delete(ws);
    });
});

// Fungsi broadcast ke semua client
function broadcast(data, excludeClient = null) {
    const message = JSON.stringify(data);
    clients.forEach((client) => {
        if (client !== excludeClient && client.readyState === WebSocket.OPEN) {
            client.send(message);
        }
    });
}

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});