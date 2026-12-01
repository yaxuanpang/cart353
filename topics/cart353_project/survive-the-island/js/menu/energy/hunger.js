let hungerLevel = 4;

const hunger = {
    body: {
        x: 80,
        y: 660.5,
        w: 45,
        h: 15
    },
    color: [
        "#ff00aeff",
        "#f207d3ff",
        "#e607f2ff",
        "#d400ffff",
        "#c300ffff",
        "#a200ffff"
    ],
    off: "#8c530d"
};

function hungerDraw() {
    drawHungerBar();
    strokeWeight(3);
    stroke(130, 75, 9);
    fill(130, 75, 9, 100);
    rect(170, 595, 60, 60, 5);
    drawStomachIcon(200, 625, 0.55);
}

function drawHungerBar() {
    push();
    noStroke();
    fill(140, 83, 13);
    rect(78, 660.5, 273, 15, 5);

    drawHungerLevel();

    strokeWeight(3);
    stroke(117, 66, 2);
    fill(140, 83, 13, 50);
    rect(78, 660.5, 273, 15, 5);
    pop();
}

function drawHungerLevel() {
    let segmentsOn = ceil(hungerLevel);

    push();
    noStroke();
    for (let i = 0; i < 6; i++) {
        if (i < segmentsOn) {
            fill(hunger.color[i]);
        }
        else {
            fill(hunger.off);
        }
        rect(hunger.body.x + i * 45, hunger.body.y, hunger.body.w, hunger.body.h);
    }
    pop();
}

function hungerDrain() {
    if (isSleeping) {
        hungerLevel = hungerLevel - (1 / 30) / 60;
    }
    else {
        hungerLevel = hungerLevel - (1 / 30) / 30;
    }
    hungerLevel = constrain(hungerLevel, 0, 6);
}