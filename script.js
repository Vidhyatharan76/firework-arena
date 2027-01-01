import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getDatabase, ref, set, onChildAdded, push, remove } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyDZZNbPJGWnvvHzMhu_3VXcR4cIbLTH43U",
    authDomain: "firework-arena.firebaseapp.com",
    databaseURL: "https://firework-arena-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "firework-arena",
    storageBucket: "firework-arena.firebasestorage.app",
    messagingSenderId: "1090295540331",
    appId: "1:1090295540331:web:296ac2ed2af3aed4141f2e"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const skyShot = ref(db, "skyShot");
const userId = 'user-' + Math.random().toString(36).substring(2, 9);

const canvas = document.getElementById('canvas');
const fireworksEle = document.getElementById('fireworks');
const toggleButton = document.getElementById('toggleButton');
const container = document.getElementById('controls');
const launchButton = document.getElementById('launch');
const liveDot = document.getElementById('live');
const music = document.getElementById('player');
const hueSlider = document.getElementById("hue");
const hueValue = document.getElementById("hueValue");

hueSlider.addEventListener('input', () => {
    hueValue.textContent = hueSlider.value;
});

music.loop = true;
music.volume = 0.3;

let mountainImage = new Image();
mountainImage.src = 'images/mountain.png';

toggleButton.addEventListener("click",(e) =>{
   e.stopPropagation();
   container.classList.toggle("open")
})

mountainImage.onload = () => {
    starback.addToFront((ctx) => {
        ctx.drawImage(
            mountainImage,
            0,
            0,
            mountainImage.width,
            mountainImage.height,
            0,
            canvas.height - mountainImage.height,
            canvas.width,
            mountainImage.height
        )
    })
}
const starback = new Starback(canvas, {
    type: 'dot',
    quantity: 12,
    direction: 225,
    backgroundColor: ['#0F2027', '#203A43', '#2C5364'],
    randomOpacity: true
})

function launch(sp, explosion, gravity, particles, friction, lineStyle, hue) {
    const fireworks = new Fireworks.default(fireworksEle, {
        traceSpeed: sp,
        particles: particles,
        hue: {min:hue, max:hue },
        acceleration: 5,
        friction: friction,
        gravity: gravity,
        trace: 3,
        explosion: explosion,
        lineStyle: lineStyle,
        sound: {
            enabled: true,
            files: [
                'audio/firework.mp3',
            ],
        },

    });
    fireworks.launch(1);
}

launchButton.addEventListener("click", () => {
    const name = document.getElementById("name").value;
    const explosion = parseInt(document.getElementById("explosion").value);
    const gravity = parseFloat(document.getElementById("gravity").value);
    const particles = parseInt(document.getElementById("particles").value);
    const speed = parseInt(document.getElementById("speed").value);
    const friction = parseFloat(document.getElementById("friction").value);
    const lineStyle = document.getElementById("lineStyle").value;
    const hue = parseInt(hueSlider.value);
    if (!isNaN(explosion) && !isNaN(gravity) && !isNaN(particles) && !isNaN(speed) && name.trim() !== "" && !isNaN(friction) && lineStyle !== "") {
        set(push(skyShot), {
            senderId: userId,
            senderName: name,
            explosion: explosion,
            gravity: gravity,
            particles: particles,
            friction: friction,
            lineStyle: lineStyle,
            hue: hue,
            speed: speed
        });
            container.classList.remove("open")
    }
    else {
        Toastify({
            text: "Please fill in all fields correctly.",
            duration: 3000,
            gravity: "top",
            position: "center",
            backgroundColor: "linear-gradient(to right, #ff5f6d, #ffc371)"
        }).showToast();
    }
});

onChildAdded(skyShot, (snap) => {
    const { senderName, explosion, gravity, particles, speed, senderId, friction, lineStyle, hue } = snap.val();
    launch(speed, explosion, gravity, particles, friction, lineStyle, hue);

    if (senderId === userId) {
        const lifetime = 2000 + explosion * 150 + gravity * 400;
        setTimeout(() => remove(ref(db, `skyShot/${snap.key}`)), lifetime);
    }

    Toastify({
        text: `Launched by ${senderName}`,
        duration: 3000,
        gravity: "top",
        position: "center",
        backgroundColor: "linear-gradient(to right, #00b09b, #96c93d)"
    }).showToast();
})

container.addEventListener("click", (e) => {
   e.stopPropagation();
});

document.addEventListener("click", () =>{
    container.classList.remove("open")
})

Swal.fire({
    title: "Enable Sound?",
    text: "Turn on background music for Firework Arena?",
    icon: "info",
    showCancelButton: true,
    confirmButtonText: "Enable Audio",
    cancelButtonText: "Silent Mode"
}).then((result) => {
    if (result.isConfirmed) {
        music.play().catch((err) => {
            console.warn("Could not start audio:", err);
        });
    }
});





