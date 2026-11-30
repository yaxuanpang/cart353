let rain = [];

function rainSetup() {
    for (let i = 0; i < 800; i++) {
        rain.push({
            x: random(0, width),
            y: random(-700, 450),
            speed: random(6, 12),
            length: random(10, 20),
            groundY: random(450, 720),    // where the drop lands in the camp
            oceanY: random(90, 230),      // where the drop lands in the ocean
            forestY: random(650, 750),    // where the drop lands in the forest
            radius: 0,
            opacity: 200
        });
    }
}

function drawCampRain() {
    if (!showRain) return;
    push();
    for (let raindrop of rain) {
        dropRain(raindrop, raindrop.groundY);
        splash(raindrop, raindrop.groundY);
    }
    pop();
}

function drawOnlySplash() {
    push();
    for (let raindrop of rain) {
        splash(raindrop, raindrop.groundY);
    }
    pop();
}

function drawOceanRain() {
    if (!showRain) return;
    push();
    for (let raindrop of rain) {
        dropRain(raindrop, raindrop.oceanY);
        splash(raindrop, raindrop.oceanY);
    }
    pop();
}

function drawForestRain() {
    if (!showRain) return;
    push();
    for (let raindrop of rain) {
        dropRain(raindrop, raindrop.forestY);
        splash(raindrop, raindrop.forestY);
    }
    pop();
}

// landY = the height where this drop hits the ground
function dropRain(raindrop, landY) {
    noStroke();
    fill(158, 239, 255);
    ellipse(raindrop.x, raindrop.y, 2, raindrop.length);
    raindrop.y = raindrop.y + raindrop.speed;

    if (raindrop.y > landY) {
        raindrop.length = raindrop.length - 5;
    }
    if (raindrop.length < 0) {
        raindrop.length = 0;
    }
}

function splash(raindrop, landY) {
    strokeWeight(2);
    stroke(190, 224, 237, raindrop.opacity);
    noFill();

    if (raindrop.y > landY) {
        ellipse(raindrop.x, landY + 10, raindrop.radius * 2, raindrop.radius / 2);
        raindrop.radius++;
        raindrop.opacity = raindrop.opacity - 10;

        if (raindrop.opacity < 0) {
            raindrop.x = random(0, width);
            raindrop.y = random(-700, 0);
            raindrop.length = random(10, 20);
            raindrop.radius = 0;
            raindrop.opacity = 200;
        }
    }
}