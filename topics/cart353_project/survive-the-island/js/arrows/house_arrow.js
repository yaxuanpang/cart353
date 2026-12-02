let showHouseArrowSign = false;
let showPayHouseSign = false;
let showHouse = false;
let sleepArrow = false;
let isSleeping = false;
let sleepStarted = false;

let sleepTimer = 0;
let sleepingTime = 0;

function houseArrowDraw() {
    houseArrow();
    hoveringHouse();
    if (showHouseArrowSign) {
        houseArrowSign();
    }
    if (showPayHouseSign) {
        payHouseSign();
    }
}

function houseArrow() {
    push();
    translate(width / 2 + 400, height / 2 - 60);

    noStroke();
    fill(255, 112, 10);
    circle(120, 100, 30);
    triangle(120, 130, 130, 90, 110, 90);

    fill(87, 41, 11);
    circle(120, 100, 20);
    pop();
}

function hoveringHouse() {
    let houseArrowCX = width / 2 + 400 + (120);
    let houseArrowCY = height / 2 - 60 + (100);
    showHouseArrowSign = dist(mouseX, mouseY, houseArrowCX, houseArrowCY) < 10;
}

function houseArrowSign() {
    push();
    translate(width / 2 + 400, height / 2 - 60);

    noStroke();
    fill(255, 112, 10);
    rect(45, -20, 150, 100, 30);

    textAlign(CENTER, CENTER);
    textSize(16);
    fill(255);
    text("build a shelter to", 123, 0);
    text("sleep in", 123, 18);
    text("=", 123, 38);
    text("20x   ", 113, 60);
    drawFireWood(83, -8, 0.45);

    pop();
}

function payHouseSign() {
    push();
    translate(1150, height / 2 - 60);
    purchaseButton(width / 2 - 100, height / 2);

    noStroke();
    textAlign(CENTER, CENTER);
    textSize(13);
    fill(255);
    text("--->", 120, 56);

    textAlign(RIGHT, CENTER);
    textSize(14);
    text(woodTaken + "x", 72, 56);
    drawFireWood(48, -11, 0.45);

    if (woodTaken - 20 < 0) {
        textSize(12);
        text("Not enough", 198, 50);
        text("wood", 182, 62);
    }

    if (woodTaken - 20 < 10 && woodTaken - 20 >= 0) {
        text(woodTaken - 20 + "x", 160, 56);
        drawFireWood(110, -11, 0.45);
    }

    if (woodTaken - 20 >= 10 && woodTaken - 20 < 100) {
        text(woodTaken - 20 + "x", 157, 56);
        drawFireWood(107, -11, 0.45);
    }

    if (woodTaken - 20 >= 100) {
        text(woodTaken - 20 + "x", 166, 56);
        drawFireWood(113, -11, 0.45);
    }
    pop();
}

function sleepSign() {
    push();
    noStroke();
    translate(1200, 175);
    fill(255, 71, 10);
    rect(0, 0, 90, 35, 8);
    triangle(40, 35, 50, 35, 45, 45);
    textAlign(CENTER, CENTER);
    fill(255);
    textSize(15);
    text("sleep", 45, 18);
    pop();
}

function playerSleeping() {
    if (isSleeping) {
        if (!sleepStarted) {
            sleepStarted = true;
            sleepTimer = millis();
            sleepingTime = random(15000, 60000);
        }
        if (millis() - sleepTimer > sleepingTime) {
            if (!showCamp) {
                showCamp = true;
                showBeach = false;
                showForest = false;
            }
            isSleeping = false;
            sleepStarted = false;
        }
    }
}

function houseMousePressed() {
    if (showCamp) {
        let houseArrowCX = width / 2 + 400 + (120);
        let houseArrowCY = height / 2 - 60 + (100);

        let clickedHouseArrow = dist(mouseX, mouseY, houseArrowCX, houseArrowCY) < 10;

        let clickedPurchaseHouseButton =
            mouseX >= 1175 &&
            mouseX <= 1365 &&
            mouseY >= 345 &&
            mouseY <= 395;

        if (showPayHouseSign && clickedPurchaseHouseButton && woodTaken >= 20) {
            woodTaken -= 20;
            jessicaTookWood -= 20;
            kevinTookWood -= 20;
            showHouse = true;
            showPayHouseSign = false;
            if (!thudSound.isPlaying()) {
                thudSound.setVolume(0.5);
                thudSound.play();
            }
            return;
        }
        showPayHouseSign = clickedHouseArrow;

        if (showHouse) {
            let clickedHouse =
                mouseX >= 1120 &&
                mouseX <= 1385 &&
                mouseY >= 226 &&
                mouseY <= 495;

            if (clickedHouse) {
                if (!sleepArrow) {
                    sleepArrow = true;
                }
                else {
                    sleepArrow = false;
                }
            }

            if (sleepArrow) {
                let clickSleepArrow =
                    mouseX >= 1200 &&
                    mouseX <= 1290 &&
                    mouseY >= 175 &&
                    mouseY <= 210;

                if (clickSleepArrow) {
                    isSleeping = true;
                    console.log("player is sleeping");
                }
            }
        }
    }
}