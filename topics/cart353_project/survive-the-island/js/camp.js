function campSetup() {
    campBackgroundSetup();
}

function campDraw() {
    campBackgroundDraw();
    drawMenu();
}


// camp interactions
function campMousePressed() {
    if (!clickSound.isPlaying()) {
        clickSound.setVolume(0.3);
        clickSound.play();
    }
    // camp arrow on island
    let campCX = width / 2 + (-110);
    let campCY = height / 2 - 30 + (-130);

    if (dist(mouseX, mouseY, campCX, campCY) < 10) {
        showIsland = false;
        showCamp = true;
    }
}