class Juego {
  constructor() {
    this.p = new Personaje();
    this.enemigos = [];
    this.cantEnemigos = 5;
    this.puntos = 0;
    this.vidas = 1;
    this.estado = 0; 
  }

  actualizar() {

    imageMode(CORNER);
    image(fondo, 0, 0, width, height);
    imageMode(CENTER);

    if (this.estado === 0) {
      cursor();
      this.pantallaInicio();
      return;
    }

    if (this.estado === 1) {
      noCursor();

      this.evaluarColisiones();

      for (let e of this.enemigos) {
        e.actualizar();
      }

      this.p.actualizar();

      fill(255);
      textAlign(LEFT);
      text("PUNTOS: " + this.puntos, 20, 20);

      textAlign(RIGHT);
      text("VIDAS: " + this.vidas, width - 20, 20);

      if (this.puntos >= 2000) {
        this.estado = 3;
      }

      return;
    }

    if (this.estado === 2) {
      cursor();
      this.pantallaPerdiste();
      return;
    }

    if (this.estado === 3) {
      cursor();
      this.pantallaGanaste();
      return;
    }
  }

  iniciarJuego() {
    this.p = new Personaje();
    this.puntos = 0;
    this.vidas = 1;

    this.enemigos = [];
    for (let i = 0; i < this.cantEnemigos; i++) {
      this.enemigos.push(new Enemigo());
    }
  
    this.estado = 1;
  }

  press() {
    if (this.estado === 0 || this.estado === 2 || this.estado === 3) {
      this.iniciarJuego();
    }
  }

  pantallaInicio() {
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(25);
    text("CLIC PARA EMPEZAR", width / 2, height / 2);
  }

  pantallaPerdiste() {
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(30);
    text("¡PERDISTE!", width / 2, height / 2 - 20);
    textSize(16);
    text("Clic para reiniciar", width / 2, height / 2 + 20);
    textSize(14);
    text("Profesor: David Bedoian", width / 2, height / 2 + 40);
    text("Ornella Nassano", width / 2, height / 2 + 60);
  }

  pantallaGanaste() {
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(30);
    text("¡GANASTE!", width / 2, height / 2 - 20);
    textSize(16);
    text("Clic para jugar otra vez", width / 2, height / 2 + 20);
    textSize(14);
    text("Profesor: David Bedoian", width / 2, height / 2 + 40);
    text("Ornella Nassano", width / 2, height / 2 + 60);
  }

  evaluarColisiones() {
    for (let e of this.enemigos) {
      let d = dist(e.x, e.y, this.p.x, this.p.y);

      let radioPersonaje = 45;
      let radioEnemigo = e.tipo === 0 ? 35 : 25;

      if (d < radioPersonaje + radioEnemigo) {

        if (e.tipo === 0) {
          this.estado = 2;
        } else {
          this.puntos += 400;
          e.reiniciarMovimiento();
        }
      }
    }
  }
}
