let x = 0;
let speedX = 5;

function setup() {
  createCanvas(400, 400);
  background("#8442f5");
  translate(width/2, height/2.5);
  
  stroke("#3c1518"); //sets the color of the outline
  strokeWeight(10); //sets the width of the outline
  
  line(90, 150, 100, 100); //draw a line
   line(-90, 150, -100, 100);
  line(100, 100, -100, 100);
  
  fill("#a44200"); // set the interior color of the following shapes
  circle(0, 0, 100);

function draw() {
  background(220);
  circle(x, 200, 50); // x variable controls circle position
  x = x + speedX; // add the speedX variable to the x position
  
  if (x > width || x < 0) // if we hit the border, reverse direction
  {
    speedX = speedX * -1;
  }
}
  
  fill("#f5ce42");
  circle(100, -60, 30);

  fill("#f5ce42");
  circle(-100, -60, 30);
}