class Personaje {
  constructor() {
    this.x = width / 2;
    this.y = height / 2;
    this.tam = 80;
    this.vel = 12;
  }

  actualizar() {
    this.x += constrain(mouseX - this.x, -this.vel, this.vel);
    this.y += constrain(mouseY - this.y, -this.vel, this.vel);
    this.dibujar();
  }

  dibujar() {
    image(personajeImg, this.x, this.y, this.tam, this.tam);
  }
}
