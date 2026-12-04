// Image Manipulation Exercise
// Jennifer
// November 16
let chip; let race; let nuit; let hand;

async function loadAssets() {
  chip = await loadImage("/assets/chip.jpg");
  hand = await loadImage("/assets/hand.jpg");
  nuit = await loadImage("/assets/nuit.jpg");
  race = await loadImage("/assets/race.jpg");
}

async function setup() {
  await loadAssets();
  createCanvas(chip.width, chip.height);
}

function draw() {
  background(220);

  //commentable lines to change effects
  // image(chip, 0, 0);
  // image(race, 0, 0);
  // image(nuit, 0, 0);
  image(hand, 0, 0);

  // load pixels 
  loadPixels();

  //commentable lines to change effects
  // majorityColor();
  // noGreenRightSide();
  // fiveColorPosterize();
  horizontalMirror();


  //update pixels
  updatePixels();
}

function majorityColor() {
  for (let i = 0; i < pixels.length; i += 4) {
    let r = pixels[i];
    let g = pixels[i + 1];
    let b = pixels[i + 2];

    if (r >= g && r >= b) {
      setPixelOneD(i, 255, 0, 0);
    }

    else if (g > r && g > b) {
      setPixelOneD(i, 0, 255, 0);
    }

    else if (b > g && b > r) {
      setPixelOneD(i, 0, 0, 255);
    }
  }


}

function noGreenRightSide() {
  for (let x = width / 2; x < width; x++) {
    for (let y = 0; y < width; y++) {

      let i = (y * width + x) * 4;
      pixels[i+1] = 0;
    }
  }
}


function fiveColorPosterize() { // changing colors based on each pxixel's average intensity
  for (let x = 0; x < width / 2; x++) {
    for (let y = height / 2; y < height; y++) {
      let i = (y * width + x) * 4;

      let r = pixels[i];
      let g = pixels[i + 1];
      let b = pixels[i + 2];
      let avg = getAvg(x, y);
      //set 5 colors
      if (avg > 205) {
        r = 170; g = 230; b = 220;
      }
      else if (avg > 155) {
        r = 105; g = 150; b = 210;
      }
      else if (avg > 105) {
        r = 120; g = 180; b = 60;
      }
      else if (avg > 55) {
        r = 130; g = 30; b = 130;
      }
      else if (avg > 0) {
        r = 90; g = 10; b = 50;
      }
      setPixelOneD(i, r, g, b);

    }

  }
}

function horizontalMirror() {
  for (let x = width / 2; x < width; x++) {
    for (let y = 0; y < height; y++) {
      let mirrorX = (width - x);
      let index = (y * width + x) * 4;      let mirrorIndex= (y * width + mirrorX) * 4;

      pixels[index] = pixels[mirrorIndex]; //r
      pixels[index + 1] = pixels[mirrorIndex + 1]; //g
      pixels[index + 2] = pixels[mirrorIndex + 2]; //b
    }
  }
}


function getAvg(x, y) { //using x y position
  let index = (y * width + x) * 4;
  let r = pixels[index];
  let g = pixels[index + 1];
  let b = pixels[index + 2];
  return int((r + g + b) / 3);
}

function setPixelOneD(pos, r, g, b) {
  //pos - 1D lication of pixel's red component
  //r, g, b: new color values 0-255
  pixels[pos] = r;
  pixels[pos + 1] = g;
  pixels[pos + 2] = b;
}