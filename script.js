
/* =================================
   FOTOĞRAF VE MEKTUPLAR
================================= */

const memories = {
    left: {
        title: "Güzel bir anımız",
        date: "",
        letter: `Sevgilim,

Buraya ilk fotoğrafın mektubunu yaz.

Sana söylemek istediğim her şeyi...`,
    },

    right: {
        title: "Bir başka güzel anımız",
        date: "",
        letter: `Canım sevgilim,

Buraya ikinci fotoğrafın mektubunu yaz.

İyi ki hayatımdasın.`,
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


/* =================================
   YOUTUBE ŞARKI BAĞLANTISI
================================= */

const song = {
    title: "Bizim Şarkımız",
    artist: "Buraya sanatçı adını yaz",
    youtubeUrl: "https://www.youtube.com/watch?v=VIDEO_ID"
};

document.getElementById("songTitle").textContent = song.title;
document.getElementById("artistName").textContent = song.artist;

document.getElementById("playSong").addEventListener("click", () => {
    window.open(song.youtubeUrl, "_blank", "noopener,noreferrer");
});


/* =================================
   KAR YAĞIŞI ANİMASYONU
================================= */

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

        ctx.arc(
            flake.x,
            flake.y,
            flake.radius,
            0,
            Math.PI * 2
        );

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
