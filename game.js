const canvas = document.getElementById('pong');
const overlay = document.getElementById('gameOverlay');
const ctx = canvas.getContext('2d');
let gameRunning = false, animationId, score = 0, cameraY = 0, platforms = [], lastTime = 0;
let player = { x: 200, y: 500, vx: 0, vy: 0, w: 30, h: 36 };
const GRAVITY = 0.22, JUMP = -8.2, timestep = 1000 / 60, keys = {};
const playerImg = new Image(); playerImg.src = 'Golf.png';

window.onkeydown = e => keys[e.key.toLowerCase()] = true;
window.onkeyup = e => keys[e.key.toLowerCase()] = false;

function initGame(event) {
    if(event) event.stopPropagation();
    canvas.style.display = 'block'; overlay.style.display = 'block';
    score = 0; cameraY = 0; platforms = []; lastTime = 0;
    platforms.push({ x: 30, y: 570, width: 340, height: 12 });
    for (let i = 1; i < 8; i++) addPlatform(600 - (i * 85));
    player.x = 200; player.y = 500; player.vy = 0; player.vx = 0;
    gameRunning = true; canvas.focus(); requestAnimationFrame(gameLoop);
}

function closeGame() { gameRunning = false; canvas.style.display = 'none'; overlay.style.display = 'none'; cancelAnimationFrame(animationId); }
function addPlatform(y) { platforms.push({ x: Math.random() * 300, y: y, width: 60, height: 10 }); }

function update() {
    if (keys['arrowleft'] || keys['a']) player.vx = -4.5;
    else if (keys['arrowright'] || keys['d']) player.vx = 4.5;
    else player.vx *= 0.8;
    player.x += player.vx; player.vy += GRAVITY; player.y += player.vy;
    if (player.x < -player.w) player.x = canvas.width;
    if (player.x > canvas.width) player.x = -player.w;
    if (player.y < 250) {
        let diff = 250 - player.y; player.y = 250; cameraY += diff;
        score = Math.floor(cameraY / 10);
        platforms.forEach(p => { p.y += diff; if (p.y > 620) { platforms.splice(platforms.indexOf(p), 1); addPlatform(0); }});
    }
    if (player.vy > 0) {
        platforms.forEach(p => {
            if (player.x + player.w > p.x && player.x < p.x + p.width && player.y + player.h > p.y && player.y + player.h < p.y + 10 + player.vy) { player.vy = JUMP; }
        });
    }
    if (player.y > 650) { alert(`Altitude: ${score}m`); closeGame(); }
}

function draw() {
    ctx.fillStyle = "#fdf6e3"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "rgba(0,0,0,0.05)";
    for(let i=0; i<canvas.width; i+=20) { ctx.beginPath(); ctx.moveTo(i,0); ctx.lineTo(i,600); ctx.stroke(); }
    ctx.fillStyle = "#333"; platforms.forEach(p => ctx.fillRect(p.x, p.y, p.width, p.height));
    ctx.drawImage(playerImg, player.x, player.y, player.w, player.h);
}

function gameLoop(ts) {
    if (!gameRunning) return;
    if (!lastTime) lastTime = ts;
    if (ts - lastTime > timestep) { update(); draw(); lastTime = ts; }
    animationId = requestAnimationFrame(gameLoop);
}