const COLORS = [
  [0, 104, 71],    // Mexico green
  [255, 255, 255], // white
  [206, 17, 43],   // Mexico red
  [10, 49, 97],    // US blue
  [255, 255, 255], // white
  [191, 10, 48],   // US red
];

function setup() {
  createCanvas(windowWidth, windowHeight);
  noStroke();
}

function draw() {
  background(15, 20, 40);

  const bandH = height / COLORS.length;
  const t = frameCount * 0.008;
  // mouse pulls the waves a little
  const pull = map(mouseX, 0, width, 0.5, 1.5);

  for (let i = 0; i < COLORS.length; i++) {
    const [r, g, b] = COLORS[i];
    fill(r, g, b, 240);

    beginShape();
    for (let x = 0; x <= width + 20; x += 20) {
      const wave = noise(x * 0.002 * pull, i * 10, t) * bandH * 1.8;
      vertex(x, i * bandH + wave - bandH * 0.4);
    }
    for (let x = width + 20; x >= 0; x -= 20) {
      const wave = noise(x * 0.002 * pull, (i + 1) * 10, t) * bandH * 1.8;
      vertex(x, (i + 1) * bandH + wave - bandH * 0.4);
    }
    endShape(CLOSE);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
