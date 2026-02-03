const canvas = document.getElementById('mathCanvas');
const ctx = canvas.getContext('2d');

let particles = [];
const formulas = [
    "x = (-b±√D)/2a", "E=mc²", "i²=-1", "sin²θ+cos²θ=1", "F=ma", 
    "∑n", "dy/dx", "∫e^x dx", "log(ab)=loga+logb", "a²+b²=c²"
];

function init() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particles = [];
    // 讓公式分散在畫面中
    for (let i = 0; i < 70; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            text: formulas[Math.floor(Math.random() * formulas.length)],
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            size: Math.random() * 10 + 14,
            opacity: Math.random() * 0.4 + 0.2
        });
    }
}

let mouse = { x: -500, y: -500 };
window.onmousemove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };

function draw() {
    ctx.fillStyle = "rgba(2, 8, 16, 0.2)"; // 背景層，產生輕微殘影
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        // 避讓邏輯：當滑鼠靠近時，公式會被「推開」
        let dx = mouse.x - p.x;
        let dy = mouse.y - p.y;
        let dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 180) {
            p.x -= dx * 0.02;
            p.y -= dy * 0.02;
        }

        // 越界重置，確保畫面不會空掉
        if (p.x < -100) p.x = canvas.width + 100;
        if (p.x > canvas.width + 100) p.x = -100;
        if (p.y < -100) p.y = canvas.height + 100;
        if (p.y > canvas.height + 100) p.y = -100;

        ctx.font = `${p.size}px 'Courier New'`;
        ctx.fillStyle = `rgba(0, 242, 255, ${p.opacity})`;
        ctx.fillText(p.text, p.x, p.y);
    });
    requestAnimationFrame(draw);
}

function sendMessage() {
    const input = document.getElementById('userInput');
    const display = document.getElementById('chatDisplay');
    if (!input.value.trim()) return;

    const uDiv = document.createElement('div');
    uDiv.className = 'msg user';
    uDiv.innerText = input.value;
    display.appendChild(uDiv);

    setTimeout(() => {
        const bDiv = document.createElement('div');
        bDiv.className = 'msg bot';
        // AI 模擬根據 JSON 資料回答
        bDiv.innerText = "收到，王鴻泰同學。作為高一學生，保持對數學與歷史的熱情是非常棒的選擇。";
        display.appendChild(bDiv);
        display.scrollTop = display.scrollHeight;
    }, 800);
    input.value = "";
}

window.onresize = init;
init();
draw();