let frequency = .02;
let amplitude = 20;
let margin = 50;
let timeSpeed = 2.5;
let headSize = 150;
let tailSize = 2;

let time = 0;

function setup() {
  createCanvas(400, 400);
  colorMode(HSB, 360, 100, 100, 100);
}

function draw() {
  background(0);
  translate(width/2, 0); // Center the ghost horizontally
  noStroke();

  let tailPos = height - margin - (tailSize/2);
  let headPos = margin + (headSize/2);
  
  let xPos; // Declare xPos so we can reference it for the eyes
  
  // Loop vertically from the bottom tail up to the top head
  for (let y = tailPos; y > headPos; y--)
  {
    // Sine and cosine waves now drive the horizontal sway based on vertical position (y)
    xPos = sin((y + time) * frequency) * amplitude;  

    // Add more sine waves with different frequencies for variation
    xPos += sin((y + time) * frequency * .75) * amplitude;
    xPos += sin((y + time) * frequency * 1.2) * amplitude;
    xPos += sin((y + time) * frequency * .6) * amplitude;

    // Add a little noise to the color
    let colorNoise = map(noise(y * .002, time * .004) + 0.033, 0.3, 0.7, 0, 30);

    fill(colorNoise, 100, 100);

    // Scale the size of the circles to taper the tail toward the bottom
    let size = map(y, tailPos, headPos, tailSize, headSize);
    
    // Draw the body segments vertically
    circle(xPos, y, size);

  // another larger transparent circle for the halo
    fill(colorNoise, 100, 100, 1);
    circle(xPos, y, size + 20);
  }

  // Draw the eyes on the head, offset horizontally
  // Notice we draw these AFTER the loop
  fill(0, 0, 0);
  circle(xPos + 15, headPos, 20);
  circle(xPos - 15, headPos, 20);
  
  time -= timeSpeed; // In p5 web editor, we should subtract time instead
}