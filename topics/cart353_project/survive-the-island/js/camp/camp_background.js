let palmTrees = [];
let frontPalmTrees = [];
let midPalmTrees = [];
let backPalmTrees = [];

let fireTimer = 0;
let checkFireRepurchase = 0;
let showFire = false;

function campBackgroundSetup() {
    createBackPalmTrees();
    createMidPalmTrees();
    createFrontPalmTrees();
    createPalmTrees();
    sunRaySetup();
}

function campBackgroundDraw() {
    background(255);
    drawCampSky();
    drawBackPalmTrees();
    if (showSunny || showWind) {
        drawSunlight4();
    }
    drawMidPalmTrees();
    drawBackSand();
    if (showSunny || showWind) {
        drawSunlight3();
    }
    drawFrontPalmTrees();
    drawMidSand();
    if (showSunny || showWind) {
        drawSunlight2();
    }
    drawPalmTrees();
    drawSand();

    if (showRain) {
        drawCampRain();
    }

    drawResourcePot(width / 2 + 15, height / 2, 1);
    houseArrowDraw();
    if (showHouse) {
        drawHouse();
        houseClickArea();
    }
    if (sleepArrow && !isSleeping) {
        sleepSign();
    }

    if (showSunny || showWind) {
        drawSunlight1();
    }
    potArrowDraw();

    if (firePurchased) {
        let fireLife = 30000; // fire lasts 30 seconds normally
        if (showRain || showWind) {
            fireLife = 10000; // fire lasts 10 seconds in wind or rain
        }

        if (millis() - fireTimer > fireLife) {
            firePurchased = false;
            checkFireRepurchase++;
            showFire = false;
            flames = [];
            if (fireCracklingSound.isPlaying()) {
                fireCracklingSound.stop();
            }
        }
        else if (showFire) {
            if (!fireCracklingSound.isPlaying()) {
                fireCracklingSound.setVolume(0.3);
                fireCracklingSound.loop();
            }
            floorGlow(width / 2 + 20, height - 190);
            drawFire(width / 2 + 20, height - 200);
            drawCampfire(width / 2 + 20, height - 195);
            fireGlow(width / 2 + 20, height / 2 + 100);
        }
    }
    else {
        fireArrowDraw();
    }

    if (checkFireRepurchase >= 1 && !firePurchased) {
        noStroke();
        fill(43, 12, 0, 50);
        ellipse(width / 2 + 20, height - 195 + 22, 150, 30);
        drawBurntCampfire(width / 2 + 20, height - 195);
    }

    cookingFood();
    filterDrink();

    if (showJessicaTakenSign) {
        jessicaTakenSign();
    }
    if (showKevinTakenSign) {
        kevinTakenSign();
    }
    if (showJessicaDeadSign) {
        jessicaDeadSign();
    }
    if (showKevinDeadSign) {
        kevinDeadSign();
    }
}

function campSounds() {
    if (showCamp) {
        if (showNoon || showAfternoon || showSunset || showDawn || showSunrise || showMorning) {
            if (!dayForestSound.isPlaying()) {
                dayForestSound.setVolume(0.1);
                dayForestSound.loop();
            }
        }
        else {
            if (dayForestSound.isPlaying()) {
                dayForestSound.stop();
            }
        }
        if (!softWindSound.isPlaying()) {
            softWindSound.setVolume(0.5);
            softWindSound.loop();
        }
        if (showDusk || showNight || nightTime || showPostNight) {
            if (!nightForestSound.isPlaying()) {
                nightForestSound.setVolume(1);
                nightForestSound.loop();
            }
        }
        else {
            if (nightForestSound.isPlaying()) {
                nightForestSound.stop();
            }
        }
    }
    else if (!showCamp) {
        if (dayForestSound.isPlaying()) {
            dayForestSound.stop();
        }
        if (nightForestSound.isPlaying()) {
            nightForestSound.stop();
        }
        if (softWindSound.isPlaying()) {
            softWindSound.stop();
        }
        if (fireCracklingSound.isPlaying()) {
            fireCracklingSound.stop();
        }
    }
}

// ======== PALM TREES =======
// ======== back row trees (no gaps) ======
const BACK_TREE_SPACING = 20;

function createBackPalmTrees() {
    backPalmTrees = [];
    for (let x = 0; x < width + 40; x += BACK_TREE_SPACING) {
        backPalmTrees.push({
            x: x + random(-12, 12),
            h: random(250, 300),
            lean: random(-45, 45),
            w: random(8, 13),
            fronds: floor(random(6, 9)),
            len: random(135, 200),
            phase: random(360)
        });
    }
}

function drawBackPalmTrees() {
    for (let tree of backPalmTrees) {
        drawPalmTree(tree);
    }
    drawFog();
}

// ======== middle row trees (no gaps) ======
const MID_TREE_SPACING = 55;

function createMidPalmTrees() {
    midPalmTrees = [];
    for (let x = 0; x < width + 40; x += MID_TREE_SPACING) {
        midPalmTrees.push({
            x: x + random(-12, 12),
            h: random(200, 380),
            lean: random(-45, 45),
            w: random(8, 13),
            fronds: floor(random(6, 9)),
            len: random(135, 200),
            phase: random(360)
        });
    }
}

function drawMidPalmTrees() {
    for (let tree of midPalmTrees) {
        drawPalmTree(tree);
    }
    drawFog();
}

//====== front trees (smaller gap) =====
const FRONT_TREE_SPACING = 40;
const FRONT_SIDE_WIDTH = 520;

function createFrontPalmTrees() {
    push();
    frontPalmTrees = [];
    for (let x = 20; x < width; x += FRONT_TREE_SPACING) {
        if (x > FRONT_SIDE_WIDTH && x < width - FRONT_SIDE_WIDTH) {
            continue;
        }
        frontPalmTrees.push({
            x: x + random(-8, 8),
            h: random(200, 350),      // trunk height
            lean: random(-45, 45),    // how far the top leans left/right
            w: random(8, 13),        // trunk thickness
            fronds: floor(random(6, 9)),
            len: random(135, 205),    // frond length
            phase: random(360)        // so the trees don't all sway in sync
        });
    }
    pop();
}

function drawFrontPalmTrees() {
    for (let tree of frontPalmTrees) {
        drawPalmTree(tree);
    }
    drawFog();
}

// ======== front row trees (gap) ======
const TREE_SPACING = 70;   // smaller number = trees closer together
const SIDE_WIDTH = 420;    // how far in from each edge the trees go (bigger = wider tree areas)

function createPalmTrees() {
    push();
    palmTrees = [];
    for (let x = 20; x < width; x += TREE_SPACING) {
        // skip the middle so only the left and right sides get trees
        if (x > SIDE_WIDTH && x < width - SIDE_WIDTH) {
            continue;
        }
        palmTrees.push({
            x: x + random(-8, 8),
            h: random(160, 350),      // trunk height
            lean: random(-45, 45),    // how far the top leans left/right
            w: random(8, 13),        // trunk thickness
            fronds: floor(random(6, 9)),
            len: random(135, 205),    // frond length
            phase: random(360)        // so the trees don't all sway in sync
        });
    }
    pop();
}

function drawPalmTrees() {
    for (let tree of palmTrees) {
        drawPalmTree(tree);
    }
}

//===== SAND ========
function drawSand() {
    push();
    noStroke();
    fill(255, 213, 122);
    beginShape();
    for (let x = 0; x <= width; x += 10) {
        let y = 435 + sin(x * 1) * 5;
        vertex(x, y);
    }
    vertex(width, height);
    vertex(0, height);
    endShape(CLOSE);
    pop();
}

function drawMidSand() {
    push();
    noStroke();
    fill(255, 213, 122);
    beginShape();
    for (let x = 0; x <= width; x += 10) {
        let y = 390 + sin(x * 1) * 5;
        vertex(x, y);
    }
    vertex(width, height);
    vertex(0, height);
    endShape(CLOSE);

    drawFog();

    pop();
}

function drawBackSand() {
    push();
    noStroke();
    fill(255, 195, 122);
    beginShape();
    for (let x = 0; x <= width; x += 10) {
        let y = 365 + sin(x * 1) * 5;
        vertex(x, y);
    }
    vertex(width, height);
    vertex(0, height);
    endShape(CLOSE);
    pop();
}

