function drawInstructions() {
    push();
    strokeWeight(5);
    stroke(153, 98, 31);
    fill(176, 114, 39);
    rect(350, 50, 800, 400, 10);

    textAlign(CENTER, CENTER);
    noStroke();
    fill(255);
    textSize(25);
    text("Instructions:", 750, 85);

    textSize(12);
    text("click 'i' to open and close", 750, 425);

    noStroke();
    fill(153, 98, 31);
    rect(745, 120, 5, 280);
    rect(760, 250, 370, 5);

    instructionCampText();
    instructionBeachText();
    instructionForestText();
    pop();
}

function instructionCampText() {
    textAlign(LEFT);
    textSize(14);
    noStroke();
    fill(255);
    text("CAMP", 400, 115);
    text("- Hover over arrows for more clues", 370, 135);
    text("- Raw fish and freshly collected water have to be", 370, 165);
    text("cooked and boiled before consuming (click on the icons)", 377, 185);

    drawWaterIcon(400, 220, 0.4);
    text("+   fire   -->", 413, 217);
    drawFilteredWaterIcon(500, 220, 0.4);

    drawFishIcon(570, 217, 0.5);
    text("+   fire   -->", 593, 217);
    drawCookedFishIcon(690, 217, 0.5);

    text("- Put resources from the collected section into the pot to", 370, 255);
    text("convert it into your personal stash", 377, 275);
    text("- Click on the island icon to see the island overview (space)", 370, 305);
    text("camp shortcut (c)", 370, 325);
    text("beach shortcut (b)", 495, 325);
    text("forest shortcut (f)", 620, 325);
    text("- Click on the cooked and boiled icons to eat and drink", 370, 355);
    text("- Click on 'J' or 'K' to trade with Jessica     or Kevin", 370, 385);
    fill(255, 204, 20);
    circle(620, 385, 10);
    fill(188, 20, 255);
    circle(690, 385, 10);

}

function instructionBeachText() {
    textAlign(LEFT);
    textSize(14);
    noStroke();
    fill(255);
    text("BEACH", 790, 115);
    text("- Click on the net and hover over the fishes, then click again", 760, 135);
    text("to catch them in the net", 767, 155);
    text("- Click on 'w' to collect water from the ocean", 760, 185);
    text("- You can only use resources from your personal stash", 760, 215);
}

function instructionForestText() {
    textAlign(LEFT);
    textSize(14);
    noStroke();
    fill(255);
    text("FOREST", 790, 275);
    text("- Press on the mouse to pick up the axe to cut trees", 760, 295);
    text("(3 cuts for 1 wood)", 767, 315);
    text("- If you are out of coins, you cannot leave camp", 760, 345);
    text("(except when sleeping)", 767, 365);

    fill(0, 255, 0);
    text("-                Survive until you get rescued", 760, 395);

    textSize(18);
    text("GOAL:", 770, 395);
}