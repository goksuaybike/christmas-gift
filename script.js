
/* FOTOĞRAF VE MEKTUPLAR */

const memories = {
    left: {
        title: "İki Güzel Ay ❤️",
        date: "",
        letter: `İki ay olmuş bile… Zamanın seninle nasıl geçtiğini bazen anlamıyorum. Kısa bir zaman gibi görünse de bu iki ayda hayatıma kattığın güzel şeyler benim için çok kıymetli oldu. Seninle gülmek, konuşmak, bazen hiçbir şey yapmadan vakit geçirmek bile güzel...`
    },

    right: {
        title: "Nice Güzel Aylara ❤️",
        date: "",
        letter: `Her şeyin hep güzel ve kolay olmasını beklemiyorum ama birbirimize iyi geldiğimiz, birbirimizi anlamaya çalıştığımız ve birlikte güzel anılar biriktirdiğimiz nice aylarımız olsun istiyorum.

İyi ki yollarımız kesişmiş, iyi ki hayatımdasın. Daha birlikte yaşayacağımız çok güzel zamanlar olsun.

İyi ki sen. Seni seviyorum. ❤️`
    }
};

const overlay = document.getElementById("letterOverlay");
const letterTitle = document.getElementById("letterTitle");
const letterDate = document.getElementById("letterDate");
const letterText = document.getElementById("letterText");

const leftPhoto = document.getElementById("leftPhoto");
const rightPhoto = document.getElementById("rightPhoto");
const closeLetter = document.getElementById("closeLetter");

function openLetter(memory) {
    letterTitle.textContent = memory.title;
    letterDate.textContent = memory.date;
    letterDate.hidden = !memory.date;
    letterText.textContent = memory.letter;

    overlay.classList.add("active");
    overlay.setAttribute("aria-hidden", "false");
    closeLetter.focus();
}

function hideLetter() {
    overlay.classList.remove("active");
    overlay.setAttribute("aria-hidden", "true");
}

leftPhoto.addEventListener("click", () => {
    openLetter(memories.left);
});

rightPhoto.addEventListener("click", () => {
    openLetter(memories.right);
});

closeLetter.addEventListener("click", hideLetter);

overlay.addEventListener("click", (event) => {
    if (event.target === overlay) {
        hideLetter();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        hideLetter();
    }
});


/* YOUTUBE ŞARKI */

const song = {
    title: "Tesadüf Aşk",
    artist: "Sertab Erener",
    youtubeUrl: "https://youtu.be/oAlnrYoLMaI?si=d41GxltXfcp-EKpG"
};

document.getElementById("songTitle").textContent = song.title;
document.getElementById("artistName").textContent = song.artist;

document.getElementById("playSong").addEventListener("click", () => {
    window.open(song.youtubeUrl, "_blank", "noopener,noreferrer");
});


/* KAR YAĞIŞI */

const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

let snowflakes = [];

function resizeSnow() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    snowflakes = Array.from({ length: 100 }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: Math.random() * 2.2 + 0.5,
        speed: Math.random() * 1.2 + 0.4,
        drift: Math.random() * 0.5 - 0.25,
        opacity: Math.random() * 0.6 + 0.3
    }));
}

function drawSnow() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    snowflakes.forEach((flake) => {
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
        ctx.fill();

        flake.y += flake.speed;
        flake.x += flake.drift;

        if (flake.y > window.innerHeight) {
            flake.y = -5;
            flake.x = Math.random() * window.innerWidth;
        }

        if (flake.x > window.innerWidth) {
            flake.x = 0;
        }

        if (flake.x < 0) {
            flake.x = window.innerWidth;
        }
    });

    requestAnimationFrame(drawSnow);
}

resizeSnow();
drawSnow();

window.addEventListener("resize", resizeSnow);
