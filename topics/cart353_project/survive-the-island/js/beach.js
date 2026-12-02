function beachSetup() {
    beachBackgroundSetup();
}

function beachDraw() {
    beachBackgroundDraw();
    drawMenu();
}

// beach interactions
function beachMousePressed() {
    // beach arrow on island
    let beachCX = width / 2 + (-183);
    let beachCY = height / 2 - 30 + (-35);

    if (goldCoins < 9 && !isSleeping) {
        if (dist(mouseX, mouseY, beachCX, beachCY) < 10) {
            showIsland = true;
            showBeach = false;
        }
    }
    else {
        if (!clickSound.isPlaying()) {
            clickSound.setVolume(0.3);
            clickSound.play();
        }
        if (dist(mouseX, mouseY, beachCX, beachCY) < 10) {
            showIsland = false;
            showBeach = true;
        }
    }
}