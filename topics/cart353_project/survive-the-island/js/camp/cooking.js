let fishCooking = false;
let cookingTime = 0;
let lastFishTaken = 0;

let filteringWater = false;
let filteringTime = 0;
let lastWaterTaken = 0;

function cookingFood() {
    // more fish added from pot = new fish is raw again
    if (fishTaken > lastFishTaken) {
        fishCooked = false;
    }
    lastFishTaken = fishTaken;

    if (fishCooking) {
        if (!showFire) {
            fishCooking = false;
        }
        else {
            cookingFish();
            if (millis() - cookingTime > 15000) {   // 15 seconds passed
                fishCooking = false;
                fishCooked = true;
            }
        }
    }
}

function filterDrink() {
    if (waterTaken > lastWaterTaken) {
        waterFiltered = false
    }
    lastWaterTaken = waterTaken;

    if (filteringWater) {
        if (!showFire) {
            filteringWater = false;
        }
        else {
            drawBucket(750, 450, 0.6);
            if (millis() - filteringTime > 15000) {   // 15 seconds passed
                filteringWater = false;
                waterFiltered = true;
            }
        }
    }
}

function cookingFish() {
    push();
    noStroke();
    fill(92, 56, 26);
    rotate(-25);
    rect(320, 801.5, 100, 3);
    pop();
    drawFishIcon(675, 571, 0.6, -25);
}

function cookingMousePressed() {
    if (showMainResourceMenu && showCamp) {
        let clickedFish =
            mouseX >= 892 &&
            mouseX <= 1022 &&
            mouseY >= 595 &&
            mouseY <= 732;

        if (showFire && clickedFish && !fishCooking && fishTaken > 0) {
            fishCooking = true;
            cookingTime = millis();
        }

        if (fishCooked && clickedFish) {
            fishCooking = false;
        }
    }

    if (showMainResourceMenu && showCamp) {
        let clickedWater =
            mouseX >= 1292 &&
            mouseX <= 1422 &&
            mouseY >= 595 &&
            mouseY <= 732;

        if (showFire && clickedWater && !filteringWater && waterTaken > 0) {
            filteringWater = true;
            filteringTime = millis();
        }

        if (waterFiltered && clickedWater) {
            filteringWater = false;
        }
    }
}