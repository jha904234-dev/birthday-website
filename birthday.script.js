const openButton = document.getElementById('openButton');
const backButton = document.getElementById('backButton');
const frontPage = document.getElementById('frontPage');
const surprisePage = document.getElementById('surprisePage');
const typedTextEl = document.getElementById('typedText');
const musicButton = document.getElementById('musicButton');
const secretStar = document.getElementById('secretStar');
const secretButton = document.getElementById('secretButton');
const secretMessage = document.getElementById('secretMessage');
const easterEggMessage = document.getElementById('easterEggMessage');
const cursorCanvas = document.getElementById('cursorSparkles');
const openLetter = document.getElementById('openLetter');
const letterPage = document.getElementById('letterPage');
const backToSurprise = document.getElementById('backToSurprise');
const foldButton = document.getElementById('foldButton');
const printButton = document.getElementById('printButton');
const letterPaperEl = document.querySelector('.letter-paper');

let audioContext;
let oscillator;
let isPlaying = false;
let typeIndex = 0;
let charIndex = 0;
const messageLines = [
    'May your smile always shine brighter than the stars.',
    'May this birthday bring happiness, peace, success, love, and unforgettable memories into your life.',
    'Keep shining, keep smiling, and never stop being amazing. ✨'
];

openButton.addEventListener('click', () => {
    frontPage.classList.remove('active');
    setTimeout(() => {
        surprisePage.classList.add('active');
        surprisePage.setAttribute('aria-hidden', 'false');
        startTyping();
    }, 260);
});

backButton.addEventListener('click', () => {
    surprisePage.classList.remove('active');
    surprisePage.setAttribute('aria-hidden', 'true');
    setTimeout(() => {
        frontPage.classList.add('active');
    }, 260);
});

musicButton.addEventListener('click', () => {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }

    if (!isPlaying) {
        playAmbientLoop();
        musicButton.textContent = 'Pause the Music 🎵';
        musicButton.setAttribute('aria-pressed', 'true');
    } else {
        stopAmbientLoop();
        musicButton.textContent = 'Play Dreamy Music 🎵';
        musicButton.setAttribute('aria-pressed', 'false');
    }
});

if (secretStar) {
    secretStar.addEventListener('click', () => {
        easterEggMessage.textContent = 'You found the hidden star wish! Always believe in the magic of your heart.';
        easterEggMessage.style.opacity = '1';
    });
}

if (secretButton && secretMessage) {
    secretButton.addEventListener('click', () => {
        secretMessage.textContent = '✨ You unlocked the special secret wish! May this day glow with extra love and magic.';
        secretMessage.classList.add('active');
        setTimeout(() => secretMessage.classList.remove('active'), 5200);
    });
    secretButton.addEventListener('click', () => {
        // Transition front -> surprise
        frontPage.classList.remove('active');
        setTimeout(() => {
            surprisePage.classList.add('active');
            surprisePage.setAttribute('aria-hidden', 'false');
            startTyping();
        }, 260);
    });
}

// Open letter page from surprise
if (openLetter && letterPage) {
    openLetter.addEventListener('click', () => {
        // hide surprise, show letter
        surprisePage.classList.remove('active');
        setTimeout(() => {
            letterPage.classList.add('active');
            letterPage.setAttribute('aria-hidden', 'false');
        }, 220);
    });
}

// Back from letter to surprise
if (backToSurprise && letterPage) {
    backToSurprise.addEventListener('click', () => {
        letterPage.classList.remove('active');
        letterPage.setAttribute('aria-hidden', 'true');
        setTimeout(() => {
            surprisePage.classList.add('active');
        }, 220);
    });
}

// Fold/unfold the paper look
if (foldButton && letterPaperEl) {
    foldButton.addEventListener('click', () => {
        letterPaperEl.classList.toggle('folded');
    });
}

// Print / Download letter as printable page
if (printButton && letterPaperEl) {
    printButton.addEventListener('click', () => {
        const content = letterPaperEl.outerHTML;
        const win = window.open('', '_blank');
        const cssHref = Array.from(document.querySelectorAll('link[rel="stylesheet"]')).map(l => l.href).join('');
        win.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Letter for SiDHu</title>`);
        // inline minimal styles to preserve paper look
        win.document.write('<style>body{margin:0;padding:30px;background:#f3efe6} .letter-paper{max-width:760px;margin:0 auto;padding:44px 54px;background:#fffdf7;border-radius:8px;box-shadow:0 30px 80px rgba(12,6,30,0.45);color:#2b1e2b;font-family: Georgia, serif;} .letter-header{font-family: Playfair Display, serif;font-size:1.4rem;color:#4b2b5a;margin-bottom:12px} .letter-content{font-size:1.05rem;line-height:1.8} .letter-sign.name{font-family:"Dancing Script",cursive;font-size:1.6rem;color:#3b1b50;margin-top:8px}</style>');
        win.document.write('</head><body>');
        win.document.write(content);
        win.document.write('</body></html>');
        win.document.close();
        win.focus();
        setTimeout(() => { win.print(); }, 400);
    });
}

function startTyping() {
    typedTextEl.textContent = '';
    charIndex = 0;
    typeIndex = 0;
    typeLine();
}

function typeLine() {
    if (typeIndex >= messageLines.length) {
        return;
    }

    const currentLine = messageLines[typeIndex];
    typedTextEl.textContent = currentLine.slice(0, charIndex);

    if (charIndex < currentLine.length) {
        charIndex += 1;
        setTimeout(typeLine, 42 + Math.random() * 28);
    } else {
        typeIndex += 1;
        charIndex = 0;
        if (typeIndex < messageLines.length) {
            typedTextEl.textContent += '\n\n';
            setTimeout(typeLine, 750);
        }
    }
}

function playAmbientLoop() {
    if (!audioContext) return;

    oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();

    oscillator.type = 'sine';
    oscillator.frequency.value = 240;
    filter.type = 'lowpass';
    filter.frequency.value = 720;
    gain.gain.value = 0.08;

    oscillator.connect(filter);
    filter.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();

    isPlaying = true;
    scheduleMelody();
}

function scheduleMelody() {
    if (!audioContext) return;

    const now = audioContext.currentTime;
    const notes = [240, 320, 270, 360, 280, 420, 300];
    notes.forEach((note, index) => {
        const time = now + index * 0.8;
        const noteOsc = audioContext.createOscillator();
        const noteGain = audioContext.createGain();
        noteOsc.type = 'triangle';
        noteOsc.frequency.value = note;
        noteGain.gain.value = 0.06;
        noteGain.gain.setValueAtTime(0.06, time);
        noteGain.gain.exponentialRampToValueAtTime(0.001, time + 0.75);
        noteOsc.connect(noteGain);
        noteGain.connect(audioContext.destination);
        noteOsc.start(time);
        noteOsc.stop(time + 0.78);
    });

    setTimeout(() => {
        if (isPlaying) {
            scheduleMelody();
        }
    }, 5600);
}

function stopAmbientLoop() {
    if (oscillator) {
        oscillator.stop();
        oscillator.disconnect();
        oscillator = null;
    }
    isPlaying = false;
}

function setupCursorCanvas() {
    const ctx = cursorCanvas.getContext('2d');
    let width = window.innerWidth;
    let height = window.innerHeight;
    cursorCanvas.width = width * devicePixelRatio;
    cursorCanvas.height = height * devicePixelRatio;
    cursorCanvas.style.width = width + 'px';
    cursorCanvas.style.height = height + 'px';
    ctx.scale(devicePixelRatio, devicePixelRatio);

    const particles = [];

    function createParticle(x, y) {
        particles.push({
            x,
            y,
            vx: (Math.random() - 0.5) * 1.6,
            vy: (Math.random() - 1.2) * 1.4,
            alpha: 1,
            size: 2 + Math.random() * 3,
            hue: 260 + Math.random() * 120,
        });
    }

    function render() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach((particle, index) => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.alpha -= 0.02;
            particle.size *= 0.98;
            ctx.fillStyle = `hsla(${particle.hue}, 90%, 75%, ${particle.alpha})`;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fill();
            if (particle.alpha <= 0.03 || particle.size <= 0.5) {
                particles.splice(index, 1);
            }
        });
        requestAnimationFrame(render);
    }

    render();

    window.addEventListener('mousemove', (event) => {
        createParticle(event.clientX, event.clientY);
        if (Math.random() > 0.7) {
            createParticle(event.clientX, event.clientY);
        }
    });

    window.addEventListener('resize', () => {
        width = window.innerWidth;
        height = window.innerHeight;
        cursorCanvas.width = width * devicePixelRatio;
        cursorCanvas.height = height * devicePixelRatio;
        cursorCanvas.style.width = width + 'px';
        cursorCanvas.style.height = height + 'px';
        ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    });
}

setupCursorCanvas();
