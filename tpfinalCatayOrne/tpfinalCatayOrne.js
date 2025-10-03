//variable global para saber en que patalla estoy
let pantalla;
let DEBUG= true;
//variable global para usar al final de draw para que nos diga en que pantalla estamos
//se le da un valor inicial en el setup

//array para cargar las fotos
let imgFondo= [];






function preload () {
  //aca hay que poner las imagenes
  //los loadImage, loadSound, loadFont, etc
  //cargar las imagenes
  /*
  imgFondo[0] = loadImage("data/PANTALLA_00.png");
   imgFondo[1] = loadImage("data/PANTALLA_01.png");
   imgFondo[2] = loadImage("data/PANTALLA_02.png");
   imgFondo[3] = loadImage("data/PANTALLA_03.png");
   */

  for (let i=0; i<4; i++) {
    imgFondo [i]= loadImage ("data/PANTALLA_"+nf (i, 2)+".png");
  }
}


function setup() {
  createCanvas (640, 480);
  // valorinicial del let
  pantalla= 0
    // se ve con el if del draw
}


function draw() {
  background (255, 0, 0);

  //ifs para mostrar las pantallas
  if (pantalla===0) {
    //mostrar pantalla de inicio:
    //invoco la funcion
    mostrarPantallaInicio();
    //creo que la creamos abajo solo para que quede mas ordenada esta parte (hablo de lo que esta en la funcion mostrar pantalla de inicio)
  } else if (pantalla ==1) {
    //primer pantala:
    image (imgFondo[1], 0, 0, width, height)
      //texto para narrar la historia
      //no entendi como usar el let y el rect, lo pude ubicar porque me lo dio chat gpt, creo que no supe ubicar las coordenadas porque si entiendo que text y el rect tienen que tener las mismas coordenadas
      push ();
    fill (100, 40);
    rect (50, height - 120, width - 100, 100);
    fill (0, 0, 255);
    textAlign (CENTER, CENTER);
    let texto= "poner texto que explique, esto sirve para que se haga un corte de texto que encaja en la caja de texto (hay que cambiarle las coordenadas o a los botones)"
      text (texto, 50, height - 120, width - 100, 100 );
    pop ();

    //y los botones con las opciones: (si no)
    mostrarBoton ("si", 100, 400, 80, 40);
    mostrarBoton ("no", 540, 400, 80, 40);
  } else if (pantalla ==2) {
    //segunda pantalla:
    image (imgFondo[2], 0, 0, width, height)
  } else if (pantalla==3) {
    //tercer pantalla:
    image (imgFondo[3], 0, 0, width, height)
  }
  if (DEBUG) {
    push();
    fill (0, 255, 0);
    textAlign (LEFT);
    textSize (14);
    text("pantalla:"+ pantalla, 20, 20);
    pop();
  }
}

function mousePressed () {
  //segun donde hago click es para que oantalla vamos
  if (pantalla===0) {
    //flujo de estado de pantalla 0 a pantalla 1
    pantalla= 1;
  } else if (pantalla ==1) {
    //preguntar si hay colision con boton si - a oantalla 2
    if (colisionRectangular (100, 400, 80, 40)) {
      pantalla=2;
    }
    //preguntar si hay colision con el boton no - a pantalla 3
    if (colisionRectangular (540, 400, 80, 40)) {
      pantalla=3;
    }
  } else if (pantalla ==2) {
    pantalla=3;
  } else if (pantalla==3) {
    pantalla=4
  }
}





/* mis funciones propias)*/


function colisionRectangular (x_, y_, ancho, alto) {
  if (mouseX>x_-ancho/2 && mouseX<x_+ancho/2 &&
    mouseY>y_-alto/2 && mouseY<y_+alto/2) {
    return true;
  } else {
    return false;
  }
}

//lo de ancho y alto no lo entiendo creo
function  mostrarBoton(texto_, x_, y_, ancho_, alto_) {
  push();
  translate (x_, y_);
  rectMode (CENTER);
  fill (0, 100, 0);
  rect (0, 0, ancho_, alto_);
  fill (255);
  textSize (24);
  textAlign (CENTER, CENTER);
  text (texto_, 0, 0);
  pop ();
}

//funciones de pantalla:
function mostrarPantallaInicio () {
  //empezarlo y terminarlo con push y pop (esto antes estaba abajo del if oantalla 0)
  push ();
  //imagen de fondo
  image (imgFondo[0], 0, 0, width, height)


    fill (255);
  textAlign (CENTER);
  textSize(24);
  fill (255, 0, 0);
  text ("hola Cata, estoy probando cosas", width/2, height/2);
  textSize(12);
  text ("esto se usaria para poner las cosas de la historia o el toca para arrancar depende en que pantalla estemos", width/2, height/2+20);
  pop ();
}
