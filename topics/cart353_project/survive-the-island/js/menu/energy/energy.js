let energyLevel = 8;

const energy = {
    body: {
        x: 80,
        y: 690.5,
        w: 45,
        h: 15
    },
    color: [
        "#ff0202ff",
        "#ff3d07ff",
        "#FF6900",
        "#FFA500",
        "#FFD200",
        "#FFFF00",
        "#AAD500",
        "#55AA00",
        "#008000",
        "#006837ff",
        "#004c68ff",
        "#003268ff",
        "#001d68ff"
    ],
    off: "#8c530d"

};

function energyDraw() {
    drawEnergyBar();
    strokeWeight(3);
    stroke(130, 75, 9);
    fill(130, 75, 9, 100);
    rect(15, 673, 60, 60, 5);
    drawLightningBolt(30, 680, 45);
}

function drawEnergyBar() {
    push();
    noStroke();
    fill(140, 83, 13);
    rect(78, 690.5, 587.5, 15, 5);

    drawEnergyLevel();

    strokeWeight(3);
    stroke(117, 66, 2);
    fill(140, 83, 13, 50);
    rect(78, 690.5, 587.5, 15, 5);
    pop();
}

function drawEnergyLevel() {
    let segmentsOn = ceil(energyLevel);

    push();
    noStroke();
    for (let i = 0; i < 13; i++) {
        if (i < segmentsOn) {
            fill(energy.color[i]);
        }
        else {
            fill(energy.off);
        }
        rect(energy.body.x + i * 45, energy.body.y, energy.body.w, energy.body.h);
    }
    pop();
}

function energyDrain() {
    if (isSleeping) {
        energyLevel = energyLevel + (1 / 30) / 15;
    }
    else if (playerFish <= 0 && playerWood <= 0 && playerWater <= 0) {
        energyLevel = energyLevel - (1 / 30) / 30;
    }
    else {
        energyLevel = energyLevel - (1 / 30) / 20;
    }

    energyLevel = constrain(energyLevel, 0, 13);
}