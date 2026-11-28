function drawHouse() {
    push();
    translate(2450, 0);
    scale(-1, 1);
    drawLog(1230, 420, 200, 50, 0);
    drawLog(1230, 370, 200, 50, 0);
    drawLog(1230, 320, 200, 50, 0);
    drawLog(1230, 270, 200, 50, 0);
    noStroke();
    fill(0, 0, 0, 100);
    rect(1230, 245, 100, 50, 15);
    rect(1230, 295, 100, 50, 15);
    rect(1230, 345, 100, 50, 15);
    rect(1230, 395, 100, 50, 15);

    drawLog(1210, 250, 200, 50, 0);
    noStroke();
    fill(0, 0, 0, 70);
    rect(1210, 225, 100, 50, 15);

    drawLog(1100, 365, 250, 40, -90);
    drawLog(1085, 370, 245, 40, -90);

    drawLog(1190, 250, 200, 50, 0);
    drawLog(1170, 270, 200, 50, 0);
    drawLog(1170, 470, 200, 50, 0);
    drawLog(1170, 420, 200, 50, 0);
    drawLog(1170, 370, 200, 50, 0);
    drawLog(1170, 320, 200, 50, 0);
    pop();
}

function houseClickArea() {
    push();
    noStroke();
    fill(255, 255, 255, 10);
    rect(1120, 226, 265, 269);
    pop();
}