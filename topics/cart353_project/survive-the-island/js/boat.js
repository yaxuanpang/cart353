let boatX = -550;
let boatSpeed = 5;
let boatY = 0;
let sinkSpeed = 5;

let islandX = 1800;
let islandSpeed = 3;

let backgroundX = 300;

let waveSpeed = 23;

let wave1Y = 570 + 800;
let wave2Y = 420 + 800;
let wave3Y = 270 + 800;
let wave4Y = 120 + 800;
let wave5Y = -30 + 800;

let gameBeganAt = 0;

function gameTime() {
    return millis() - gameBeganAt;
}

//draws the boat
function drawBoat() {
    push();
    translate(boatX, boatY);
    noStroke();
    fill(227, 148, 74);
    quad(0, 530, 200, 530, 170, 570, 30, 570);

    //the cabin
    quad(40, 530, 50, 520, 100, 520, 110, 530);

    //windows
    fill(255);
    rect(52, 523, 20, 5);
    //front window
    rect(77, 523, 20, 5);

    //anchor
    stroke(0)
    strokeWeight(2)
    noFill();
    arc(160, 542, 10, 10, 0, 180);
    line(160, 546, 160, 538);

    noStroke();
    fill(277, 148, 74);
    rect(127, 365, 5, 165);
    fill(277, 148, 74);
    rect(7, 497, 120, 5);

    //the sails
    fill(255);
    triangle(15, 495, 125, 365, 125, 495);
    triangle(135, 375, 190, 525, 135, 525);
    pop();
}

// draws ocean water
function oceanWater() {
    push();
    noStroke();
    //the ocean
    beginShape();
    let tide = sin(frameCount * 0.8) * 5;
    fill(0, 48, 160);
    for (let x = 0; x <= width; x += 10) {
        let swell = sin(x * 0.5 + frameCount * 2) * 10;
        let y = 520 + sin(x * 2) * 5;
        vertex(x, y + tide + swell);
    }
    vertex(width, height);
    vertex(0, height);
    endShape(CLOSE);
    pop();
}

// draws background water
function backWater() {
    //the ocean
    push();
    noStroke();
    beginShape();
    let tide = sin(frameCount * 0.8) * 0.3;
    fill(0, 58, 173);
    for (let x = 0; x <= width; x += 10) {
        let swell = sin(x * 0.5 - frameCount * 2) * 10;
        let y = 550 + sin(x * 2) * 3;
        vertex(x, y + tide + swell);
    }
    vertex(width, height);
    vertex(0, height);
    endShape(CLOSE);
    pop();
}

// draws the sun and clouds
function skyBackground() {
    push();
    noStroke();
    fill(255, 255, 255, 15);
    rect(0, 0, width, 50);
    rect(0, 0, width, 100);
    rect(0, 0, width, 150);
    rect(0, 0, width, 200);
    rect(0, 0, width, 250);
    rect(0, 0, width, 300);
    rect(0, 0, width, 350);
    rect(0, 0, width, 400);
    rect(0, 0, width, 450);
    rect(0, 0, width, 500);
    rect(0, 0, width, 550);
    pop();
}

// draws the side of the island
function islandSide() {
    push();
    noStroke();
    fill(225, 205, 145);
    if (islandX > 1500) {
        islandX -= islandSpeed;
    }
    arc(islandX, 600, 400, 200, 180, 360);
    pop();
}

// draws the sun in the intro
function drawStartSun() {
    push();
    translate(backgroundX, 0);
    if (backgroundX > 0) {
        backgroundX -= islandSpeed;
    }
    noStroke();
    fill(252, 213, 121, 30);
    circle(width / 2 + 20, 50, 300);
    fill(252, 213, 121, 30);
    circle(width / 2 + 20, 50, 265);
    fill(252, 213, 121, 50);
    circle(width / 2 + 20, 50, 220);
    fill(252, 213, 121, 50);
    circle(width / 2 + 20, 50, 185);
    fill(252, 213, 121, 50);
    circle(width / 2 + 20, 50, 130);
    fill(252, 213, 121, 50);
    circle(width / 2 + 20, 50, 90);
    fill(252, 213, 121, 70);
    circle(width / 2 + 20, 50, 65);
    fill(252, 213, 121, 70);
    circle(width / 2 + 20, 50, 50);

    fill(255, 243, 201);
    circle(width / 2 + 20, 50, 40);

    drawLightCloud(770, -80, 0.5);
    drawLightCloud(770, -100, 0.7);
    drawLightCloud(0, -100, 1);
    pop();
}

// waves transitioning from intro to the game
function transitionWaves() {
    //moves the waves up when the boat crashes on the island
    if (boatY > 210) {
        if (wave1Y > 570) {
            wave1Y = max(570, wave1Y - waveSpeed);
        }
        else if (wave2Y > 420) {
            wave2Y = max(420, wave2Y - waveSpeed);
        }
        else if (wave3Y > 270) {
            wave3Y = max(270, wave3Y - waveSpeed);
        }
        else if (wave4Y > 120) {
            wave4Y = max(120, wave4Y - waveSpeed);
        }
        else if (wave5Y > -400) {
            wave5Y = wave5Y - waveSpeed;
        }

        if (wave5Y <= -30) {
            if (waterSound.isPlaying()) {
                waterSound.stop();
            }
            noonTimer = millis();
            gameStart = false;
        }
    }

    // draws the waves
    push();
    noStroke();
    beginShape();
    fill(140, 242, 255);
    for (let x = 0; x <= width; x += 10) {
        let y = wave5Y + sin(x * 2) * 15;
        vertex(x, y);
    }
    vertex(width, height);
    vertex(0, height);
    endShape(CLOSE);

    beginShape();
    fill(124, 231, 252);
    for (let x = 0; x <= width; x += 10) {
        let y = wave4Y + sin(x * 2) * 15;
        vertex(x, y);
    }
    vertex(width, height);
    vertex(0, height);
    endShape(CLOSE);

    beginShape();
    fill(107, 223, 255);
    for (let x = 0; x <= width; x += 10) {
        let y = wave3Y + sin(x * 2) * 15;
        vertex(x, y);
    }
    vertex(width, height);
    vertex(0, height);
    endShape(CLOSE);

    beginShape();
    fill(67, 198, 250);
    for (let x = 0; x <= width; x += 10) {
        let y = wave2Y + sin(x * 2) * 15;
        vertex(x, y);
    }
    vertex(width, height);
    vertex(0, height);
    endShape(CLOSE);

    beginShape();
    fill(35, 177, 252);
    for (let x = 0; x <= width; x += 10) {
        let y = wave1Y + sin(x * 2) * 15;
        vertex(x, y);
    }
    vertex(width, height);
    vertex(0, height);
    endShape(CLOSE);
    pop();
}