let juego;
let fondo;
let personajeImg;
let enemigoMaloImg;
let enemigoBuenoImg;

function preload() {
  fondo = loadImage("data/fondo.jpg");
  personajeImg = loadImage("data/personaje.jpg");
  enemigoMaloImg = loadImage("data/enemigoMalo.jpg");
  enemigoBuenoImg = loadImage("data/enemigoBueno.jpg");
musicaFondo = loadSound("data/cancion.mp3");
}

function setup() {
  createCanvas(640, 480);
  imageMode(CENTER);
  juego = new Juego();
}

function draw() {
  background(0);       
  juego.actualizar();  
}

function mousePressed() {
  juego.press();
}
