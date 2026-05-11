/**
 * GEMINI AI COLLABORATION - ETERNAL LOVE EDITION
 */

const mainCard = document.getElementById('mainCard');
const title = document.getElementById('mainTitle');
const subtitle = document.getElementById('mainSubtitle');
const btnGroup = document.getElementById('btnGroup');
const bgMusic = document.getElementById('bgMusic');

let step = 0;
let userName = "Azizam";

// --- 1. YULDUZLI OSMON (Background G'oyasi) ---
function createStars() {
    const container = document.body;
    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.cssText = `
            position: fixed;
            width: ${Math.random() * 3}px;
            height: ${Math.random() * 3}px;
            background: white;
            border-radius: 50%;
            top: ${Math.random() * 100}vh;
            left: ${Math.random() * 100}vw;
            opacity: ${Math.random()};
            z-index: -1;
            animation: twinkle ${Math.random() * 5 + 3}s infinite;
        `;
        container.appendChild(star);
    }
}
createStars();

// --- 2. SEHRLI KURSOR EFFEKTI ---
document.addEventListener('mousemove', (e) => {
    const sparkle = document.createElement('div');
    sparkle.className = 'cursor-sparkle';
    sparkle.style.left = e.clientX + 'px';
    sparkle.style.top = e.clientY + 'px';
    
    const colors = ['#ff2d55', '#7b2dff', '#ffffff'];
    sparkle.style.background = colors[Math.floor(Math.random() * colors.length)];
    
    document.body.appendChild(sparkle);

    sparkle.animate([
        { transform: 'translate(0, 0) scale(1)', opacity: 1 },
        { transform: `translate(${(Math.random()-0.5)*40}px, 40px) scale(0)`, opacity: 0 }
    ], { duration: 800 }).onfinish = () => sparkle.remove();
});

// --- 3. ASOSIY LOGIKA VA BOSQICHLAR ---
btnGroup.addEventListener('click', (e) => {
    if (e.target.id === 'startBtn') {
        const inputName = prompt("Ismingizni yozing ✨");
        if (inputName) userName = inputName;
        bgMusic.play().catch(() => {});
        step = 1;
        updateUI();
    }
});

function updateUI() {
    mainCard.style.opacity = '0';
    mainCard.style.transform = 'translateY(20px)';

    setTimeout(() => {
        if (step === 1) {
            title.innerText = `${userName}, bilasizmi dunyodagi eng mo'jizakor inson kim?`;
            subtitle.innerText = "Yaxshilab o'ylab ko'ring... 😊";
            btnGroup.innerHTML = `<button class="btn-premium primary" onclick="step=2; updateUI();">Kim ekan? 🤔</button>`;
        } 
        else if (step === 2) {
            title.innerHTML = `U hozir shu so'zlarni o'qib turibdi... <br> <span style="color: var(--accent); font-family: 'Dancing Script'; font-size: 3rem; display: block; margin-top: 15px;">Ya'ni Siz! ❤️</span>`;
            subtitle.innerText = "Yuragimning har bir urishi sizga atalganini aytish vaqti keldi...";
            btnGroup.innerHTML = `<button class="btn-premium primary" onclick="step=3; updateUI();">Davomini o'qish... ✨</button>`;
        }
        else if (step === 3) {
            title.innerText = "Sizni butun borlig'im bilan sevaman!";
            subtitle.innerHTML = `
                Har bir kuningizni baxtga to'ldirishga, har bir tabassumingizga <br>
                sababchi bo'lishga va'da beraman. <br><br>
                <strong style="color: white; font-size: 1.2rem;">Mening hayotim bo'lishga rozimisiz? 💍</strong>
            `;
            btnGroup.innerHTML = `
                <div style="position: relative; display: flex; justify-content: center; width: 100%; gap: 20px;">
                    <button id="yesBtn" class="btn-premium primary">Ha, roziman ❤️</button>
                    <button id="noBtn" class="btn-premium secondary">Yo'q</button>
                </div>
            `;
            initInteractiveButtons();
        }
        
        mainCard.style.opacity = '1';
        mainCard.style.transform = 'translateY(0)';
    }, 400);
}

// --- 4. YO'Q QOCHISHI VA HA MAGNIT EFFEKTI ---
function initInteractiveButtons() {
    const noBtn = document.getElementById('noBtn');
    const yesBtn = document.getElementById('yesBtn');
    let yesScale = 1;

    noBtn.addEventListener('mouseenter', () => {
        const maxX = window.innerWidth - noBtn.offsetWidth - 100;
        const maxY = window.innerHeight - noBtn.offsetHeight - 100;
        
        noBtn.style.position = 'fixed';
        noBtn.style.left = Math.random() * maxX + 'px';
        noBtn.style.top = Math.random() * maxY + 'px';
        
        yesScale += 0.2;
        yesBtn.style.transform = `scale(${yesScale})`;
        
        const jokes = ["Tutilmasman! 😜", "O'ylang! ✨", "Hech qachon! 👋", "Topolmaysiz! 😉"];
        noBtn.innerText = jokes[Math.floor(Math.random() * jokes.length)];
        if (navigator.vibrate) navigator.vibrate(50);
    });

    document.addEventListener('mousemove', (e) => {
        if(!yesBtn) return;
        const rect = yesBtn.getBoundingClientRect();
        const bX = rect.left + rect.width / 2;
        const bY = rect.top + rect.height / 2;
        const dist = Math.hypot(e.clientX - bX, e.clientY - bY);

        if (dist < 200) {
            const angle = Math.atan2(e.clientY - bY, e.clientX - bX);
            const force = (200 - dist) / 18;
            yesBtn.style.transform = `scale(${yesScale + force/20}) translate(${Math.cos(angle) * force}px, ${Math.sin(angle) * force}px)`;
        }
    });

    yesBtn.addEventListener('click', () => {
        explodeParticles();
        showFinalScene();
    });
}

// --- 5. PORTLASH EFFEKTI ---
function explodeParticles() {
    for (let i = 0; i < 150; i++) {
        const p = document.createElement('div');
        p.style.cssText = `
            position: fixed; width: 8px; height: 8px; background: hsl(${Math.random()*360}, 100%, 60%);
            border-radius: 50%; top: 50%; left: 50%; z-index: 10000; pointer-events: none;
        `;
        document.body.appendChild(p);

        const a = Math.random() * Math.PI * 2;
        p.animate([
            { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
            { transform: `translate(${Math.cos(a)*window.innerWidth}px, ${Math.sin(a)*window.innerHeight}px) scale(0)`, opacity: 0 }
        ], { duration: 2000, easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)' }).onfinish = () => p.remove();
    }
}

// --- 6. YAKUNIY SAHNA (BUTUN UMRGA VARIANTI) ---
function showFinalScene() {
    mainCard.style.opacity = '0';
    setTimeout(() => {
        mainCard.style.width = '480px';
        mainCard.innerHTML = `
            <h1 class="title" style="color: var(--accent); font-size: 3rem;">Baxtlimiz! ❤️</h1>
            <div class="letter-box" style="text-align: center;">
                Azizam ${userName}, <br><br>
                Sizning "Ha" javobingiz hayotimni mazmunga to'ldirdi. <br>
                Endi bizning sevgimiz vaqt bilan o'lchanmaydi... <br><br>
                <div style="font-size: 2.5rem; color: var(--accent); animation: pulse 2s infinite;">∞</div>
                <h2 style="color: #ff2d55; font-family: 'Dancing Script';">BUTUN UMRGA...</h2>
                <p style="font-size: 0.9rem; opacity: 0.8;">Sizni har doim ardoqlashga so'z beraman. ✨</p>
            </div>
        `;
        mainCard.style.opacity = '1';
        setInterval(floatHearts, 400);
    }, 600);
}

function floatHearts() {
    const h = document.createElement('div');
    h.innerText = ['❤️', '✨', '🌸', '💍'][Math.floor(Math.random()*4)];
    h.style.cssText = `position:fixed; bottom:-50px; left:${Math.random()*100}vw; font-size:25px; transition:6s linear; opacity:0.7; z-index:1;`;
    document.body.appendChild(h);
    setTimeout(() => { h.style.transform = 'translateY(-110vh) rotate(360deg)'; h.style.opacity='0'; }, 100);
    setTimeout(() => h.remove(), 6000);
}