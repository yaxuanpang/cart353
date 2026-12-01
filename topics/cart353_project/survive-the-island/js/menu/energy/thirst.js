let thirstLevel = 5;   // how many segments are on (6 = full)

const thirst = {
    body: {
        x: 392,
        y: 660.5,
        w: 45,
        h: 15
    },
    color: [
        "#55e5feff",
        "#55cefeff",
        "#55a7feff",
        "#5588feff",
        "#556cfeff",
        "#6355feff"
    ],
    off: "#8c530d"
};

function thirstDraw() {
    drawThirstBar();
    strokeWeight(3);
    stroke(130, 75, 9);
    fill(130, 75, 9, 100);
    rect(510, 595, 60, 60, 5);
    drawWaterIcon(540, 630, 0.7);
}

function drawThirstBar() {
    push();
    noStroke();
    fill(140, 83, 13);
    rect(390, 660.5, 273, 15, 5);

    drawThirstLevel();

    strokeWeight(3);
    stroke(117, 66, 2);
    fill(140, 83, 13, 50);
    rect(390, 660.5, 273, 15, 5);
    pop();
}

function thirstDrain() {
    if (isSleeping) {
        thirstLevel = thirstLevel - (1 / 30) / 45;
    }
    else {
        thirstLevel = thirstLevel - (1 / 30) / 20;
    }
    thirstLevel = constrain(thirstLevel, 0, 6);
}

function drawThirstLevel() {
    let segmentsOn = ceil(thirstLevel);

    push();
    noStroke();
    for (let i = 0; i < 6; i++) {
        if (i < segmentsOn) {
            fill(thirst.color[i]);
        }
        else {
            fill(thirst.off);
        }
        rect(thirst.body.x + i * 45, thirst.body.y, thirst.body.w, thirst.body.h);
    }
    pop();
}