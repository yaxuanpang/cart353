let kevinGiven = false;
let kevinTakenFish = false;
let kevinTakenWood = false;
let kevinTakenWater = false;
let showKevinTakenSign = false;
let kevinSignShown = false;

let kevinDelay = 0;

let kevinPanicking = false;

let kevinTookFish = 0;
let kevinTookWood = 0;
let kevinTookWater = 0;
let kevinCoins = 160;

let kevinTimer = 0;

let kevinSleeping = false;

let deathKevinTimer = 0;
let closeKevinDeathTimer = 0
let kevinDied = false;
let showKevinDeadSign = false;

function kevinPanic() {
    if (kevinTookFish <= 10 || kevinTookWood <= 3 || kevinTookWater <= 15) {
        if (dayCount >= 1) {
            kevinPanicking = true;
        }
    }
}

function kevinDeath() {
    if (kevinDied) {
        if (showKevinDeadSign && millis() - closeKevinDeathTimer > 10000) {
            showKevinDeadSign = false;
        }
        return;
    }

    if (dayCount >= 1 && (kevinTookFish <= 0 || kevinTookWood <= 0 || kevinTookWater <= 0)) {
        if (millis() - deathKevinTimer > 30000) {
            kevinDied = true;
            showKevinDeadSign = true;
            closeKevinDeathTimer = millis();
        }
    }
    else {
        deathKevinTimer = millis();
    }
}

function kevinDeadSign() {
    push();
    translate(640, 20);
    strokeWeight(3);
    stroke(117, 66, 2);
    fill(140, 83, 13);
    rect(0, 0, 250, 60, 10);
    noStroke();
    fill(255, 0, 0);
    circle(60, 30, 13);
    textAlign(CENTER, CENTER);
    noStroke();
    fill(255);
    textSize(20);
    text("Kevin died", 135, 30);
    pop();
}

function kevinGive() {
    if (showSunset && !kevinGiven && !kevinDied) {
        //low player contribution = high kevin contribution
        //less than 40 fish from player = low
        if (playerFish >= 40) {
            if (kevinCoins > 9) {
                let kevinCollectedFish = floor(random(5, 10));
                potCollectedFish += kevinCollectedFish;
                kevinCoins -= 10;
            }
        }
        else {
            if (kevinCoins > 9) {
                let kevinCollectedFish = floor(random(0, 7));
                potCollectedFish += kevinCollectedFish;
                kevinCoins -= 10;
            }
        }
        //less than 20 wood from player = low
        if (playerWood >= 20) {
            if (kevinCoins > 29) {
                let kevinCollectedWood = floor(random(13, 36));
                totalWoodCount += kevinCollectedWood;
                potCollectedWood += kevinCollectedWood;
                kevinCoins -= 30;
                console.log((totalWoodCount + "kevin: " + kevinCollectedWood + "coins: " + kevinCoins));
            }
        }
        else {
            if (kevinCoins > 29) {
                let kevinCollectedWood = floor(random(10, 24));
                totalWoodCount += kevinCollectedWood;
                potCollectedWood += kevinCollectedWood;
                kevinCoins -= 30;
                console.log((totalWoodCount + "kevin: " + kevinCollectedWood + "coins: " + kevinCoins));
            }
        }
        //less than 30 water from player = low
        if (playerWater >= 30) {
            if (kevinCoins > 9) {
                let kevinCollectedWater = floor(random(3, 12));
                potCollectedWater += kevinCollectedWater;
            }
        }
        else {
            if (kevinCoins > 9) {
                let kevinCollectedWater = floor(random(0, 6));
                potCollectedWater += kevinCollectedWater;
            }
        }
        kevinGiven = true;
    }
    if (showDawn) {
        kevinGiven = false;
    }
}

function kevinPotTaken() {
    if (showAfternoon && !kevinDied) {
        kevinTakenFish = false;
        kevinTakenWood = false;
        kevinTakenWater = false;
        showKevinTakenSign = false;
        kevinSignShown = false;
        kevinTimer = millis();
        kevinDelay = random(5000, 10000);
    }
    kevinTakeFish();
    kevinTakeWood();
    kevinTakeWater();

    if (!kevinSignShown) {
        if (kevinTakenFish || kevinTakenWood || kevinTakenWater) {
            showKevinTakenSign = true;
            kevinSignShown = true;
        }
    }
}

function kevinTakeFish() {
    if (showSunset && !kevinTakenFish) {
        if (millis() - kevinTimer > kevinDelay) {
            if (potCollectedFish > 0) {
                let roll = random(100);
                if (kevinPanicking) {
                    if (roll < 15) {
                        kevinTookFish += potCollectedFish;
                        potCollectedFish = 0;
                        console.log("greedy kevin:" + kevinTookFish);
                    }
                    else if (roll < 70) {
                        kevinTookFish += round(potCollectedFish * 0.5);
                        potCollectedFish -= round(potCollectedFish * 0.5);
                        console.log("kevin good:" + kevinTookFish);
                    }
                    else {
                        kevinTookFish += round(potCollectedFish * 0.3);
                        potCollectedFish -= round(potCollectedFish * 0.3);
                        console.log("kevin nice:" + kevinTookFish);
                    }
                    kevinTakenFish = true;
                }
                else {
                    if (roll < 10) { // slightly higher chance for kevin to take more fish
                        kevinTookFish += potCollectedFish;
                        potCollectedFish = 0;
                        console.log("greedy kevin:" + kevinTookFish);
                    }
                    else if (roll < 40) {
                        kevinTookFish += round(potCollectedFish * 0.5);
                        potCollectedFish -= round(potCollectedFish * 0.5);
                        console.log("kevin good:" + kevinTookFish);
                    }
                    else {
                        kevinTookFish += round(potCollectedFish * 0.3);
                        potCollectedFish -= round(potCollectedFish * 0.3);
                        console.log("kevin nice:" + kevinTookFish);
                    }
                    kevinTakenFish = true;
                }

            }
        }
    }
}

function kevinTakeWood() {
    if (showSunset && !kevinTakenWood) {
        if (millis() - kevinTimer > kevinDelay) {
            if (potCollectedWood > 0) {
                let roll = random(100);
                if (kevinPanicking) {
                    if (roll < 15) {
                        kevinTookWood += potCollectedWood;
                        potCollectedWood = 0;
                        console.log("greedy kevin:" + kevinTookWood);
                    }
                    else if (roll < 70) {
                        kevinTookWood += round(potCollectedWood * 0.5);
                        potCollectedWood -= round(potCollectedWood * 0.5);
                        console.log("kevin good:" + kevinTookWood);
                    }
                    else {
                        kevinTookWood += round(potCollectedWood * 0.3);
                        potCollectedWood -= round(potCollectedWood * 0.3);
                        console.log("kevin nice:" + kevinTookWood);
                    }
                    kevinTakenWood = true;
                }
                else {
                    if (roll < 5) {
                        kevinTookWood += potCollectedWood;
                        potCollectedWood = 0;
                        console.log("greedy kevin:" + kevinTookWood);
                    }
                    else if (roll < 20) {
                        kevinTookWood += round(potCollectedWood * 0.5);
                        potCollectedWood -= round(potCollectedWood * 0.5);
                        console.log("kevin good:" + kevinTookWood);
                    }
                    else {
                        kevinTookWood += round(potCollectedWood * 0.3);
                        potCollectedWood -= round(potCollectedWood * 0.3);
                        console.log("kevin nice:" + kevinTookWood);
                    }
                    kevinTakenWood = true;
                }

            }
        }
    }
}

function kevinTakeWater() { //higher chance of kevin taking more water
    if (showSunset && !kevinTakenWater) {
        if (millis() - kevinTimer > kevinDelay) {
            if (potCollectedWater > 0) {
                let roll = random(100);
                if (kevinPanicking) {
                    if (roll < 20) {
                        kevinTookWater += potCollectedWater;
                        potCollectedWater = 0;
                        console.log("greedy kevin:" + kevinTookWater);
                    }
                    else if (roll < 60) {
                        kevinTookWater += round(potCollectedWater * 0.5);
                        potCollectedWater -= round(potCollectedWater * 0.5);
                        console.log("kevin good:" + kevinTookWater);
                    }
                    else {
                        kevinTookWater += round(potCollectedWater * 0.3);
                        potCollectedWater -= round(potCollectedWater * 0.3);
                        console.log("kevin nice:" + kevinTookWater);
                    }
                    kevinTakenWater = true;
                }
                else {
                    if (roll < 10) {
                        kevinTookWater += potCollectedWater;
                        potCollectedWater = 0;
                        console.log("greedy kevin:" + kevinTookWater);
                    }
                    else if (roll < 45) {
                        kevinTookWater += round(potCollectedWater * 0.5);
                        potCollectedWater -= round(potCollectedWater * 0.5);
                        console.log("kevin good:" + kevinTookWater);
                    }
                    else {
                        kevinTookWater += round(potCollectedWater * 0.3);
                        potCollectedWater -= round(potCollectedWater * 0.3);
                        console.log("kevin nice:" + kevinTookWater);
                    }
                    kevinTakenWater = true;
                }

            }
        }
    }
}

function kevinTakenSign() {
    push();
    translate(640, height / 2);
    strokeWeight(3);
    stroke(117, 66, 2);
    fill(140, 83, 13);
    rect(0, 0, 250, 80, 10);
    textAlign(CENTER, CENTER);
    noStroke();
    fill(255);
    textSize(20);
    text("Kevin took resources", 130, 40);
    textSize(10);
    text("(press Z)", 130, 63);
    fill(188, 20, 255);
    circle(130, 15, 20);
    pop();
}

function kevinKeyPressed() {
    if (keyCode === 90) {
        showKevinTakenSign = false;
    }
}