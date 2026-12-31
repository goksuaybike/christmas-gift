/* FOTOĞRAF VE MEKTUPLAR */

const memories = {
    left: {
        title: "İki Güzel Yıl ❤️",
        date: "",
        letter: `İki yıl olmuş bile… Zamanın seninle nasıl geçtiğini bazen anlamıyorum. Kısa bir zaman gibi görünse de bu iki yılda hayatıma kattığın güzel şeyler benim için çok kıymetli oldu. Seninle gülmek, konuşmak, bazen hiçbir şey yapmadan vakit geçirmek bile güzel...`
    },

    right: {
        title: "Nice Güzel Yıllara ❤️",
        date: "",
        letter: `Her şeyin hep güzel ve kolay olmasını beklemiyorum ama birbirimize iyi geldiğimiz, birbirimizi anlamaya çalıştığımız ve birlikte güzel anılar biriktirdiğimiz nice yıllarımız olsun istiyorum.

İyi ki yollarımız kesişmiş, iyi ki hayatımdasın. Daha birlikte yaşayacağımız çok güzel zamanlar olsun.

İyi ki sen. Seni seviyorum. ❤️`
    }
};

/* MEKTUP PENCERESİ */

const dialog = document.getElementById("letterDialog");
const letterCard = dialog.querySelector(".letter-card");
const letterTitle = document.getElementById("letterTitle");
const letterDate = document.getElementById("letterDate");
const letterText = document.getElementById("letterText");
const closeButton = document.getElementById("closeLetter");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let opener = null;

function openLetter(memory, button) {
    opener = button;
    letterTitle.textContent = memory.title;
    letterDate.textContent = memory.date;
    letterDate.hidden = !memory.date;
    letterText.textContent = memory.letter;

    dialog.classList.remove("closing");
    dialog.showModal();
    letterCard.scrollTop = 0;
    closeButton.focus();
}

function hideLetter() {
    if (!dialog.open || dialog.classList.contains("closing")) return;

    if (reducedMotion.matches) {
        dialog.close();
        return;
    }
    dialog.classList.add("closing");
    setTimeout(() => dialog.close(), 250);
}

document.getElementById("leftPhoto").addEventListener("click", (event) => {
    openLetter(memories.left, event.currentTarget);
});

document.getElementById("rightPhoto").addEventListener("click", (event) => {
    openLetter(memories.right, event.currentTarget);
});

closeButton.addEventListener("click", hideLetter);

/* Mektubun dışına (karanlık alana) tıklanınca kapat */
dialog.addEventListener("click", (event) => {
    if (event.target === dialog) hideLetter();
});

/* ESC tuşu: kapanış animasyonu da oynasın */
dialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        event.preventDefault();
        hideLetter();
    }
});
dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    hideLetter();
});

dialog.addEventListener("close", () => {
    dialog.classList.remove("closing");
    if (opener) opener.focus({ preventScroll: true });
});


/* YILBAŞI AĞACI
   Tüm ölçüler 600 x 760 birimlik sahneye göredir. */

const STAGE_W = 600;
const STAGE_H = 760;
const TREE_TOP = 68;
const TREE_BOTTOM = 650;

/* Sabit tohumlu rastgele sayı: ağaç her açılışta aynı görünür */
function seededRandom(seed) {
    return () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
    };
}

/* Verilen yükseklikte ağacın yarı genişliği (kat kat dal etkisiyle) */
function halfWidth(y) {
    const t = Math.min(Math.max((y - TREE_TOP) / (TREE_BOTTOM - TREE_TOP), 0), 1);
    const tier = 1 + 0.09 * Math.sin(t * Math.PI * 13);
    return (8 + 238 * Math.pow(t, 0.92)) * tier;
}

/* İğne yapraklı tek bir dal */
function drawBranch(ctx, rand, x0, y0, x1, y1, shade) {
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2 + Math.abs(x1 - x0) * 0.16;
    const length = Math.hypot(x1 - x0, y1 - y0);
    const steps = Math.max(6, Math.round(length / 3.2));
    const colors = [
        `hsl(${146 + rand() * 12} 48% ${7 + shade * 9}%)`,
        `hsl(${138 + rand() * 14} 42% ${11 + shade * 15}%)`,
        `hsl(${118 + rand() * 22} 32% ${17 + shade * 23}%)`
    ];

    ctx.strokeStyle = "#1c2a17";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(cx, cy, x1, y1);
    ctx.stroke();

    colors.forEach((color, layer) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5 - layer * 0.25;
        ctx.beginPath();

        for (let i = 1; i <= steps; i++) {
            const t = i / steps;
            const u = 1 - t;
            const x = u * u * x0 + 2 * u * t * cx + t * t * x1;
            const y = u * u * y0 + 2 * u * t * cy + t * t * y1;
            const angle = Math.atan2(
                2 * u * (cy - y0) + 2 * t * (y1 - cy),
                2 * u * (cx - x0) + 2 * t * (x1 - cx)
            );

            for (const side of [-1, 1]) {
                const a = angle + side * (0.45 + rand() * 0.75);
                const len = (7 + rand() * 9) * (1 - t * 0.4) * (1 - layer * 0.16);
                ctx.moveTo(x, y);
                ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len + layer * -0.8);
            }
        }
        ctx.stroke();
    });
}

function drawFoliage(ctx, rand) {
    /* Gövde */
    const trunk = ctx.createLinearGradient(274, 0, 326, 0);
    trunk.addColorStop(0, "#24150d");
    trunk.addColorStop(0.5, "#6a4429");
    trunk.addColorStop(1, "#24150d");
    ctx.fillStyle = trunk;
    ctx.fillRect(276, 600, 48, 105);

    /* Alt dallar önce çizilir, üstteki dallar üzerine biner */
    const rows = 40;
    for (let row = rows; row >= 0; row--) {
        const baseY = TREE_TOP + 20 + (row / rows) * (TREE_BOTTOM - TREE_TOP - 45);
        const width = halfWidth(baseY + 12);
        const count = 5 + Math.round(width / 17);

        for (let i = 0; i < count; i++) {
            const spread = (i + rand()) / count * 2 - 1;
            const endX = 300 + spread * width;
            const endY = baseY + 8 + rand() * 24;
            const startX = 300 + spread * width * 0.22;
            const startY = baseY - 14 - rand() * 14;
            const shade = Math.min(1, 0.15 + rand() * 0.6 + Math.abs(spread) * 0.3);
            drawBranch(ctx, rand, startX, startY, endX, endY, shade);
        }
    }

    /* Tepe filizi */
    for (let i = 0; i < 9; i++) {
        drawBranch(ctx, rand, 300, TREE_TOP + 2 + i * 4, 300 + (rand() - 0.5) * 26, TREE_TOP + 22 + i * 5, 0.8);
    }
}

/* Süsleri birbirine yapışmayacak şekilde dağıtır */
function placeOrnaments(rand, total) {
    const spots = [];

    while (spots.length < total) {
        let best = null;

        for (let k = 0; k < 14; k++) {
            const y = TREE_TOP + 55 + Math.pow(rand(), 0.7) * (TREE_BOTTOM - TREE_TOP - 100);
            const x = 300 + (rand() * 2 - 1) * halfWidth(y) * 0.84;
            const gap = Math.min(999, ...spots.map((s) => Math.hypot(s.x - x, s.y - y)));
            if (!best || gap > best.gap) best = { x, y, gap };
        }
        spots.push(best);
    }
    return spots.sort((a, b) => a.y - b.y);
}

function drawOrnament(ctx, x, y, r, [light, mid, dark], striped) {
    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, .5)";
    ctx.shadowBlur = 9;
    ctx.shadowOffsetY = 5;

    const ball = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
    ball.addColorStop(0, light);
    ball.addColorStop(0.45, mid);
    ball.addColorStop(1, dark);
    ctx.fillStyle = ball;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (striped) {
        ctx.strokeStyle = "rgba(247, 224, 166, .8)";
        ctx.lineWidth = 1.4;
        for (const offset of [-0.18, 0.22]) {
            ctx.beginPath();
            ctx.ellipse(x, y + r * offset, r * 0.96, r * 0.22, 0, 0.08, Math.PI - 0.08);
            ctx.stroke();
        }
    }

    /* Askı başlığı ve parlama */
    ctx.fillStyle = "#c9a660";
    ctx.fillRect(x - r * 0.22, y - r * 1.22, r * 0.44, r * 0.32);
    ctx.strokeStyle = "rgba(241, 220, 167, .7)";
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(x, y - r * 1.38, r * 0.18, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "rgba(255, 255, 255, .75)";
    ctx.beginPath();
    ctx.ellipse(x - r * 0.36, y - r * 0.4, r * 0.2, r * 0.12, -0.7, 0, Math.PI * 2);
    ctx.fill();
}

function drawTree() {
    const canvas = document.getElementById("tree");
    const context = canvas.getContext("2d");
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    const rand = seededRandom(2027);

    canvas.width = STAGE_W * scale;
    canvas.height = STAGE_H * scale;
    context.scale(scale, scale);
    context.lineCap = "round";

    /* Zemindeki sıcak ışık ve gölge */
    context.save();
    context.translate(300, 712);
    context.scale(1, 0.14);
    const floor = context.createRadialGradient(0, 0, 20, 0, 0, 300);
    floor.addColorStop(0, "rgba(0, 0, 0, .55)");
    floor.addColorStop(0.55, "rgba(216, 165, 80, .18)");
    floor.addColorStop(1, "rgba(216, 165, 80, 0)");
    context.fillStyle = floor;
    context.fillRect(-300, -300, 600, 600);
    context.restore();

    drawFoliage(context, rand);

    const palette = [
        ["#fff3c9", "#d4ac5a", "#6d4c18"],  /* altın */
        ["#e88a86", "#9c2733", "#430b14"],  /* bordo */
        ["#fffdf6", "#e8dbc0", "#8d7d60"],  /* krem */
        ["#f7c3a0", "#b8693f", "#53260f"],  /* bakır */
        ["#b7d3dc", "#3f6f83", "#132c38"]   /* buz mavisi */
    ];

    placeOrnaments(rand, 38).forEach((spot, index) => {
        const radius = 7.5 + rand() * 4 + (spot.y / TREE_BOTTOM) * 2.5;
        drawOrnament(context, spot.x, spot.y, radius, palette[index % palette.length], index % 6 === 3);
    });
}

/* Işık zincirleri: ağacı saran sarkık yaylar boyunca */
function addLights() {
    const layer = document.getElementById("treeLights");
    const rand = seededRandom(31);

    [150, 228, 318, 415, 515, 605].forEach((y, strand) => {
        const width = halfWidth(y) * 0.88;
        const count = Math.round(width / 11);

        for (let i = 0; i <= count; i++) {
            const t = i / count;
            const x = 300 - width + t * width * 2;
            const tilt = (strand % 2 ? -1 : 1) * (t - 0.5) * 34;
            const light = document.createElement("span");

            light.style.left = (x / STAGE_W) * 100 + "%";
            light.style.top = ((y + Math.sin(t * Math.PI) * 26 + tilt - 14) / STAGE_H) * 100 + "%";
            light.style.animationDelay = -(rand() * 6) + "s";
            light.style.animationDuration = 2.2 + rand() * 2 + "s";
            layer.appendChild(light);
        }
    });
}


/* HEDİYELER */

/* x, y: ön yüzün sol üst köşesi; w, h: boyut */
function giftMarkup({ x, y, w, h, color, ribbon, pattern }, index) {
    const d = Math.round(w * 0.16);          /* yan yüz derinliği */
    const up = d * 0.55;
    const lid = Math.max(14, h * 0.2);
    const cx = x + w / 2;
    const band = Math.max(11, w * 0.13);
    const s = Math.min(w, 110) / 100;        /* fiyonk ölçeği */
    const front = `x="${x}" y="${y}" width="${w}" height="${h}"`;
    const top = `M${x - 4} ${y} l${d} ${-up} h${w + 8} l${-d} ${up}Z`;

    return `
    <defs>
        <linearGradient id="box${index}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="${color[0]}"/>
            <stop offset="1" stop-color="${color[1]}"/>
        </linearGradient>
        <linearGradient id="silk${index}" x1="0" x2="1">
            <stop offset="0" stop-color="${ribbon[1]}"/>
            <stop offset=".45" stop-color="${ribbon[0]}"/>
            <stop offset="1" stop-color="${ribbon[1]}"/>
        </linearGradient>
        <pattern id="paper${index}" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(${pattern === "stripes" ? 45 : 0})">
            ${pattern === "stripes"
                ? '<rect width="5" height="18" fill="#fff" opacity=".13"/>'
                : pattern === "dots"
                    ? '<circle cx="5" cy="5" r="2" fill="#f1dca7" opacity=".55"/><circle cx="14" cy="14" r="1.2" fill="#fff" opacity=".35"/>'
                    : ""}
        </pattern>
    </defs>
    <ellipse cx="${cx + d / 2}" cy="${y + h}" rx="${w * 0.66}" ry="9" fill="#000" opacity=".4"/>
    <path d="M${x + w} ${y} l${d} ${-up} v${h} l${-d} ${up}Z" fill="${color[1]}"/>
    <path d="M${x + w} ${y} l${d} ${-up} v${h} l${-d} ${up}Z" fill="#000" opacity=".25"/>
    <rect ${front} fill="url(#box${index})"/>
    <rect ${front} fill="url(#paper${index})"/>
    <rect x="${cx - band / 2}" y="${y}" width="${band}" height="${h}" fill="url(#silk${index})"/>
    <rect x="${x}" y="${y + lid}" width="${w}" height="5" fill="#000" opacity=".22"/>
    <rect x="${x - 4}" y="${y}" width="${w + 8}" height="${lid}" rx="1.5" fill="url(#box${index})"/>
    <rect x="${x - 4}" y="${y}" width="${w + 8}" height="${lid}" rx="1.5" fill="url(#paper${index})"/>
    <path d="M${x + w + 4} ${y} l${d} ${-up} v${lid} l${-d} ${up}Z" fill="${color[1]}"/>
    <path d="${top}" fill="${color[0]}"/>
    <path d="${top}" fill="#fff" opacity=".12"/>
    <path d="M${cx - band / 2} ${y} l${d} ${-up} h${band} l${-d} ${up}Z" fill="${ribbon[0]}"/>
    <rect x="${cx - band / 2}" y="${y}" width="${band}" height="${lid}" fill="url(#silk${index})"/>
    <g transform="translate(${cx + d / 2} ${y - up / 2}) scale(${s})" fill="url(#silk${index})" stroke="${ribbon[1]}" stroke-width=".8">
        <path d="M-3 0 C-14 6 -18 18 -27 27 L-17 25 -15 34 C-9 22 -4 12 3 2Z"/>
        <path d="M3 0 C12 8 16 16 28 22 L19 24 20 33 C11 24 4 12 -3 2Z"/>
        <path d="M-2 -2 C-16 -27 -42 -24 -36 -8 C-32 4 -14 4 -2 -2Z"/>
        <path d="M2 -2 C16 -27 42 -24 36 -8 C32 4 14 4 2 -2Z"/>
        <path d="M-7 -5 C-18 -16 -30 -16 -29 -9 C-24 -4 -15 -4 -7 -5Z M7 -5 C18 -16 30 -16 29 -9 C24 -4 15 -4 7 -5Z" fill="#000" opacity=".28" stroke="none"/>
        <ellipse rx="8" ry="6.5"/>
    </g>`;
}

function addGifts() {
    const red = ["#a9343f", "#5f121e"];
    const green = ["#2c6247", "#0f3123"];
    const gold = ["#dcbd7c", "#8f6a31"];
    const cream = ["#f4ead6", "#bba987"];
    const goldSilk = ["#f7e2a8", "#a57c36"];
    const redSilk = ["#b43a47", "#66131f"];

    /* Arkadakiler önce */
    const gifts = [
        { x: 128, y: 618, w: 92, h: 84, color: green, ribbon: goldSilk, pattern: "dots" },
        { x: 392, y: 600, w: 88, h: 100, color: red, ribbon: goldSilk, pattern: "stripes" },
        { x: 62, y: 668, w: 90, h: 58, color: cream, ribbon: redSilk, pattern: "stripes" },
        { x: 191, y: 660, w: 112, h: 80, color: red, ribbon: goldSilk, pattern: "plain" },
        { x: 328, y: 678, w: 74, h: 60, color: gold, ribbon: ["#3b7457", "#123526"], pattern: "plain" },
        { x: 440, y: 654, w: 92, h: 70, color: green, ribbon: ["#fff6e2", "#bfa97e"], pattern: "dots" }
    ];

    document.getElementById("gifts").innerHTML = gifts.map(giftMarkup).join("");
}

drawTree();
addLights();
addGifts();


/* KAR YAĞIŞI */

const snowCanvas = document.getElementById("snow");
const snow = snowCanvas.getContext("2d");

let snowflakes = [];
let snowWidth = 0;
let snowHeight = 0;
let snowFrame = 0;
let lastTime = 0;

function createFlake() {
    return {
        x: Math.random() * snowWidth,
        y: Math.random() * snowHeight,
        radius: Math.random() * 1.7 + 0.5,
        speed: Math.random() * 0.6 + 0.25,
        drift: Math.random() * 0.4 - 0.2,
        opacity: Math.random() * 0.45 + 0.2
    };
}

function resizeSnow() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const widthChanged = snowWidth !== window.innerWidth;

    snowWidth = window.innerWidth;
    snowHeight = window.innerHeight;
    snowCanvas.width = snowWidth * dpr;
    snowCanvas.height = snowHeight * dpr;
    snow.setTransform(dpr, 0, 0, dpr, 0, 0);

    /* Telefonda adres çubuğu açılıp kapanınca kar sıfırlanmasın */
    if (widthChanged) {
        const count = Math.min(90, Math.round(snowWidth / 12));
        snowflakes = Array.from({ length: count }, createFlake);
    }
}

function drawSnow(time) {
    const delta = Math.min((time - lastTime) / 16.7 || 1, 3);
    lastTime = time;
    snow.clearRect(0, 0, snowWidth, snowHeight);

    snowflakes.forEach((flake) => {
        flake.y += flake.speed * delta;
        flake.x = (flake.x + flake.drift * delta + snowWidth) % snowWidth;

        if (flake.y > snowHeight + 3) {
            flake.y = -3;
        }

        snow.beginPath();
        snow.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        snow.fillStyle = `rgba(255, 250, 240, ${flake.opacity})`;
        snow.fill();
    });

    snowFrame = requestAnimationFrame(drawSnow);
}

function updateSnow() {
    cancelAnimationFrame(snowFrame);
    snow.clearRect(0, 0, snowWidth, snowHeight);
    if (!reducedMotion.matches) snowFrame = requestAnimationFrame(drawSnow);
}

resizeSnow();
updateSnow();
window.addEventListener("resize", resizeSnow);
reducedMotion.addEventListener("change", updateSnow);
