let palmTrees1 = [];
let midPalmTrees1 = [];
let midPalmTrees2 = [];
let frontPalmTrees1 = [];
let frontPalmTrees2 = [];
let frontPalmTrees3 = [];
let frontPalmTrees4 = [];
let frontPalmTrees5 = [];
let frontPalmTrees6 = [];
let frontPalmTrees7 = [];
let frontPalmTrees8 = [];

let showAxe = false;
let hitCount = 0;
let axeTimer = 0;
let chopCount = 0;

let treesChopped = 0;

function forestBackgroundSetup() {
    createMidPalmTrees1();
    createMidPalmTrees2();
    createFrontPalmTrees1();
    createFrontPalmTrees4();
    createFrontPalmTrees5();
    createFrontPalmTrees6();
    createFrontPalmTrees7();
    createFrontPalmTrees8();
    fireflySetup();
    butterflySetup();
    sunRaySetup();
}

function forestBackgroundDraw() {
    drawCampSky();
    drawBackGrass();
    drawMidPalmTrees1();
    drawMidGrass2();
    drawMidPalmTrees2();
    drawMidSand();
    drawMidGrass();
    drawFrontPalmTrees1();
    if (showSunny || showWind) {
        sunRay4();
    }
    drawSand();
    drawGrass();
    drawFrontPalmTrees4();

    if (showSunny || showWind) {
        sunRay3();
    }
    drawMidSand2();
    drawMidGrass3();
    drawOnlySplash();

    drawFrontPalmTrees5();

    if (showSunny || showWind) {
        sunRay2();
    }
    drawFrontPalmTrees6();
    drawFrontSand();
    drawFrontGrass();
    if (showNoon || showAfternoon || showSunset || showDawn || showSunrise || showMorning || showDusk) {
        if (showCloudy || showSunny) {
            butterflyDraw();
        }
    }

    if (showRain) {
        drawForestRain();
    }

    drawFrontPalmTrees7();
    if (showSunny || showWind) {
        sunRay1();
    }

    drawFrontPalmTrees8();
    drawAxeMove();
    if (showSunny || showWind) {
        sunRay0();
    }

    syncTreesWithWood();
}

function forestSounds() {
    if (showForest) {
        if (showNoon || showAfternoon || showSunset || showDawn || showSunrise || showMorning) {
            if (!dayTreeSound.isPlaying()) {
                dayTreeSound.setVolume(0.2);
                dayTreeSound.loop();
            }
        }
        else {
            if (dayTreeSound.isPlaying()) {
                dayTreeSound.stop();
            }
        }
        if (!rustleSound.isPlaying()) {
            rustleSound.setVolume(0.8);
            rustleSound.loop();
        }
        if (showDusk || showNight || nightTime || showPostNight) {
            if (!nightTreeSound.isPlaying()) {
                nightTreeSound.setVolume(1.2);
                nightTreeSound.loop();
            }
        }
        else {
            if (nightTreeSound.isPlaying()) {
                nightTreeSound.stop();
            }
        }
    }
    else if (!showForest) {
        if (dayTreeSound.isPlaying()) {
            dayTreeSound.stop();
        }
        if (nightTreeSound.isPlaying()) {
            nightTreeSound.stop();
        }
        if (rustleSound.isPlaying()) {
            rustleSound.stop();
        }
        if (hitSound.isPlaying()) {
            hitSound.stop();
        }
    }
}

function syncTreesWithWood() {
    let treesDown = floor(totalWoodCount / 4);
    while (treesChopped < treesDown) {
        chopTree();
        treesChopped++;
    }
}

function drawAxeMove() {
    if (showAxe && mouseIsPressed && showForest && !isSleeping) {
        let t = 0;
        t = constrain((millis() - axeTimer) / 1000, 0, 1);

        const swing = sin(t * 180);// starts slowly, speeds up into the strike

        drawAxe(
            lerp(mouseX - 5, mouseX - 112, swing),
            lerp(mouseY - 63, mouseY - 7.5, swing),
            1,
            lerp(25, -45, swing)
        );

        if (millis() - axeTimer > 1000) {
            hitCount++;
            chopCount++;
            axeTimer = millis();
        }
    } else {
        axeTimer = millis(); // not holding = timer and count reset
        hitCount = 0;
        chopCount = 0;
    }

    if (mouseIsPressed) {
        if (showCollectedResourcesMenu && mouseX >= 3 && mouseX <= 213 && mouseY >= 270 && mouseY <= 570) {
            showAxe = false;
        }
        else if (showGoldCoinsMenu && mouseX >= 1297 && mouseX <= 1497 && mouseY >= 523 && mouseY <= 583) {
            showAxe = false;

        }
        else if (showMainResourceMenu && mouseX >= 3 && mouseX <= 1497 && mouseY >= 590 && mouseY <= 737) {
            showAxe = false;
        }
        else {
            showAxe = true;
            if (!hitSound.isPlaying()) {
                hitSound.setVolume(0.05);
                hitSound.play();
            }
        }
    }

    if (showAxe && hitCount >= 3) {
        woodCollected++;
        playerWood++;
        totalWoodCount++
        hitCount = 0;

        let treesDown = floor(totalWoodCount / 4);
        if (treesDown > treesChopped) {
            chopTree();
            treesChopped++;
        }
    }
    console.log((totalWoodCount));

    if (showAxe && chopCount >= 12) {
        chopTree();
        treesChopped++;
        chopCount = 0;
    }
}

function chopTree() {
    let rows = [
        frontPalmTrees8,
        frontPalmTrees7,
        frontPalmTrees6,
        frontPalmTrees5,
        frontPalmTrees4,
        frontPalmTrees1,
        midPalmTrees2,
        midPalmTrees1,
        palmTrees1
    ];
    for (let row of rows) {
        if (row.length) {
            row.pop();
            return;
        }
    }
}

function drawFog() {
    push();
    if (showSunny || showWind) {
        noStroke();
        if (showNoon || showMorning) {
            fill(84, 212, 255, 30);
        }
        if (showAfternoon) {
            fill(250, 156, 85, 15);
        }
        if (showSunset || showSunrise) {
            fill(250, 133, 45, 15);
        }
        if (showDusk || showDawn) {
            fill(0, 0, 0, 30);
        }
        if (showNight || showPostNight) {
            fill(0, 0, 0, 40);
        }
        if (nightTime) {
            fill(0, 0, 0, 50);
        }
        rect(0, 0, width, height);
    }
    if (showCloudy || showRain) {
        noStroke();
        fill(184, 182, 180, 30);
        rect(0, 0, width, height);
    }
    pop();
}

const MID_TREE_SPACING1 = 15;

function createMidPalmTrees1() {
    midPalmTrees1 = [];
    for (let x = 0; x < width + 40; x += MID_TREE_SPACING1) {
        midPalmTrees1.push({
            x: x + random(-12, 12),
            h: random(300, 350),
            lean: random(-45, 45),
            w: random(8, 14),
            fronds: floor(random(6, 9)),
            len: random(135, 200),
            phase: random(360)
        });
    }
}

function drawMidPalmTrees1() {
    for (let tree of midPalmTrees1) {
        drawPalmTree(tree);
    }
    drawFog();
}

const MID_TREE_SPACING2 = 25;

function createMidPalmTrees2() {
    midPalmTrees2 = [];
    for (let x = 0; x < width + 40; x += MID_TREE_SPACING2) {
        midPalmTrees2.push({
            x: x + random(-12, 12),
            h: random(280, 380),
            lean: random(-45, 45),
            w: random(8, 14),
            fronds: floor(random(6, 9)),
            len: random(135, 200),
            phase: random(360)
        });
    }
}

function drawMidPalmTrees2() {
    for (let tree of midPalmTrees2) {
        drawPalmTree(tree);
    }
    drawFog();
}

const FRONT_TREE_SPACING1 = 30;
const SIDE_WIDTH1 = 720;

function createFrontPalmTrees1() {
    push();
    frontPalmTrees1 = [];
    for (let x = 20; x < width; x += FRONT_TREE_SPACING1) {
        if (x > SIDE_WIDTH1 && x < width - SIDE_WIDTH1) {
            continue;
        }
        frontPalmTrees1.push({
            x: x + random(-8, 8),
            h: random(300, 400),
            lean: random(-45, 45),
            w: random(8, 15),
            fronds: floor(random(6, 9)),
            len: random(135, 205),
            phase: random(360)
        });
    }
    pop();
}

function drawFrontPalmTrees1() {
    for (let tree of frontPalmTrees1) {
        drawPalmTree(tree);
    }
    drawFog();
}

const FRONT_TREE_SPACING4 = 40;
const SIDE_WIDTH4 = 690;

function createFrontPalmTrees4() {
    push();
    frontPalmTrees4 = [];
    for (let x = 20; x < width; x += FRONT_TREE_SPACING4) {
        if (x > SIDE_WIDTH4 && x < width - SIDE_WIDTH4) {
            continue;
        }
        frontPalmTrees4.push({
            x: x + random(-8, 8),
            h: random(500, 550),
            lean: random(-45, 45),
            w: random(15, 20),
            fronds: floor(random(6, 9)),
            len: random(135, 205),
            phase: random(360)
        });
    }
    pop();
}

function drawFrontPalmTrees4() {
    for (let tree of frontPalmTrees4) {
        drawCloserPalmTree(tree);
    }
    drawFog();
}

const FRONT_TREE_SPACING5 = 40;
const SIDE_WIDTH5 = 650;

function createFrontPalmTrees5() {
    push();
    frontPalmTrees5 = [];
    for (let x = 20; x < width; x += FRONT_TREE_SPACING5) {
        if (x > SIDE_WIDTH5 && x < width - SIDE_WIDTH5) {
            continue;
        }
        frontPalmTrees5.push({
            x: x + random(-8, 8),
            h: random(450, 700),
            lean: random(-45, 45),
            w: random(15, 20),
            fronds: floor(random(6, 9)),
            len: random(135, 205),
            phase: random(360)
        });
    }
    pop();
}

function drawFrontPalmTrees5() {
    for (let tree of frontPalmTrees5) {
        drawCloserPalmTree(tree);
    }
    drawFog();
}

const FRONT_TREE_SPACING6 = 40;
const SIDE_WIDTH6 = 600;

function createFrontPalmTrees6() {
    push();
    frontPalmTrees6 = [];
    for (let x = 20; x < width; x += FRONT_TREE_SPACING6) {
        if (x > SIDE_WIDTH6 && x < width - SIDE_WIDTH6) {
            continue;
        }
        frontPalmTrees6.push({
            x: x + random(-8, 8),
            h: random(500, 680),
            lean: random(-45, 45),
            w: random(15, 20),
            fronds: floor(random(6, 9)),
            len: random(135, 205),
            phase: random(360)
        });
    }
    pop();
}

function drawFrontPalmTrees6() {
    for (let tree of frontPalmTrees6) {
        drawCloserPalmTree(tree);
    }
}

const FRONT_TREE_SPACING7 = 70;
const SIDE_WIDTH7 = 560;

function createFrontPalmTrees7() {
    push();
    frontPalmTrees7 = [];
    for (let x = 20; x < width; x += FRONT_TREE_SPACING7) {
        if (x > SIDE_WIDTH7 && x < width - SIDE_WIDTH7) {
            continue;
        }
        frontPalmTrees7.push({
            x: x + random(-8, 8),
            h: random(800, 880),
            lean: random(-45, 45),
            w: random(15, 20),
            fronds: floor(random(6, 9)),
            len: random(235, 305),
            phase: random(360)
        });
    }
    pop();
}

function drawFrontPalmTrees7() {
    for (let tree of frontPalmTrees7) {
        drawClosestPalmTree(tree);
    }
    drawFog();
}

const FRONT_TREE_SPACING8 = 70;
const SIDE_WIDTH8 = 400;

function createFrontPalmTrees8() {
    push();
    frontPalmTrees8 = [];
    for (let x = 20; x < width; x += FRONT_TREE_SPACING8) {
        if (x > SIDE_WIDTH8 && x < width - SIDE_WIDTH8) {
            continue;
        }
        frontPalmTrees8.push({
            x: x + random(-8, 8),
            h: random(850, 900),
            lean: random(-45, 45),
            w: random(30, 40),
            fronds: floor(random(6, 9)),
            len: random(235, 305),
            phase: random(360)
        });
    }
    pop();
}

function drawFrontPalmTrees8() {
    for (let tree of frontPalmTrees8) {
        drawClosestPalmTree(tree);
    }
}