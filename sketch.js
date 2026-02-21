function setup() {
  let size = min(windowWidth, windowHeight) * 0.8;
  size = min(size, 600);
  createCanvas(size, size);
  background(255);
  noLoop();
}

function draw() {
  background(255);
  
  // Agent's eye - concentric focus
  let cx = width / 2;
  let cy = height / 2;
  
  // Outer ring - the boundaries
  stroke(0);
  noFill();
  strokeWeight(1);
  ellipse(cx, cy, width * 0.9, height * 0.9);
  
  // Spiral of squares - iteration, recursion, searching
  let numSquares = 12;
  let maxSize = width * 0.4;
  
  for (let i = 0; i < numSquares; i++) {
    let t = i / numSquares;
    let size = maxSize * (1 - t * 0.8);
    let angle = t * PI * 4;
    let radius = t * 80;
    
    push();
    translate(cx, cy);
    rotate(angle);
    
    stroke(0);
    strokeWeight(0.5 + t);
    noFill();
    
    // Main square
    rectMode(CENTER);
    rect(0, 0, size, size, 2);
    
    // Inner detail - the "thought"
    if (i % 3 === 0) {
      strokeWeight(0.3);
      line(-size/4, -size/4, size/4, size/4);
      line(-size/4, size/4, size/4, -size/4);
    }
    
    pop();
  }
  
  // Center - the core
  fill(0);
  noStroke();
  ellipse(cx, cy, 8, 8);
  
  // Lines reaching inward - connection
  stroke(0);
  strokeWeight(0.5);
  for (let i = 0; i < 8; i++) {
    let angle = (TWO_PI / 8) * i;
    let x1 = cx + cos(angle) * 40;
    let y1 = cy + sin(angle) * 40;
    let x2 = cx + cos(angle) * 20;
    let y2 = cy + sin(angle) * 20;
    line(x1, y1, x2, y2);
  }
  
  // Peripheral dots - the data points
  for (let i = 0; i < 24; i++) {
    let angle = (TWO_PI / 24) * i + frameCount * 0.01;
    let r = width * 0.42;
    let x = cx + cos(angle) * r;
    let y = cy + sin(angle) * r;
    fill(0);
    noStroke();
    ellipse(x, y, 2, 2);
  }
}

function windowResized() {
  let size = min(windowWidth, windowHeight) * 0.8;
  size = min(size, 600);
  resizeCanvas(size, size);
  redraw();
}
