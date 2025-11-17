let noise = new Noise(Math.random());
let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");
// Function to resize the canvas to the full window
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    ctx = canvas.getContext("2d");
}

// Initial size
resizeCanvas();

// Resize automatically when window size changes
window.addEventListener('resize', resizeCanvas);
ctx.lineWidth = 5;
ctx.strokeStyle = "black";
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    let t = performance.now() / 1000;
    for (let x = 0; x < canvas.width; x++) {
        let y = canvas.height * (noise.perlin2(x / 500, t) + 1) / 2;
        console.log(y);
        ctx.lineTo(x, y);
    }

    ctx.stroke();
    window.requestAnimationFrame(draw);
}
draw();