let showIsland = false;
let showCamp = true;
let showBeach = false;
let showForest = false;

let beachCharged = false;
let forestCharged = false;

let gameStart = true;
let Dead = false;

function setup() {
    createCanvas(1500, 750); //canvas size
    angleMode(DEGREES); //angle is in degrees
    frameRate(30); //frame rate

    //setup from camp, beach and forest
    campSetup();
    beachSetup();
    forestSetup();

    rainSetup();
}

function draw() {
    if (gameStart) {
        if (boatX < 1140) {
            boatX += boatSpeed;
        }
        else if (boatX = 1140) {
            boatY += sinkSpeed;
        }

        background(66, 161, 255);
        skyBackground();
        oceanWater();
        drawBoat();
        islandSide();
        backWater();
        drawStartSun();

        fill(252, 213, 121, 50);
        rect(0, 0, width, height);

        transitionWaves();
    }
    else if (!gameStart) {

        if (!Dead) {
            jessicaGive(); //jessica contribution to pot
            kevinGive(); //kevin contribution to pot

            jessicaPotTaken(); //jessica taking from pot
            kevinPotTaken(); //jessica taking from pot

            drawDayCycle(); //day cycle
            dailyWeather(); //daily weather
            weatherCycle(); //weather cycles

            playerSleeping(); //sleep and awake cycle
            waterEvaporating(); //water from waterCollected evaporates

            jessicaDeath();
            kevinDeath();

            energyDrain(); //energy
            hungerDrain(); //hunger
            thirstDrain(); //thirst

        }
        if (energyLevel <= 0 || hungerLevel <= 0 || thirstLevel <= 0) {
            Dead = true;
        } // if energy, hunger or thirst is at 0, the player is dead
        //island overview
        if (showIsland) {
            islandDraw();
            //dark view because it is night
            if (nightTime || showNight || showPostNight) {
                noStroke();
                fill(0, 0, 0, 150);
                rect(0, 0, width, height);

                campArrowDraw(); // arrow to go to camp
                beachArrowDraw(); // arrow to go to the beach
                forestArrowDraw(); // arrow to go to the forest
            }
            //slighlty orange view because it is sunrise and sunset
            if (showSunset || showSunrise) {
                noStroke();
                fill(250, 161, 45, 30);
                rect(0, 0, width, height);

                campArrowDraw();
                beachArrowDraw();
                forestArrowDraw();
            }

            //slightly darker than the day -> transition between day and night
            if (showDusk || showDawn) {
                fill(0, 0, 0, 70);
                rect(0, 0, width, height);

                campArrowDraw();
                beachArrowDraw();
                forestArrowDraw();
            }
        }

        //camp
        if (showCamp) {
            campDraw();

            if (showCloudy || showRain) {
                fill(10, 10, 10, 70);
                rect(0, 0, width, height);
            }
            //dark view because it is night
            if (nightTime) {
                drawFog(); //fog creates distance
                noStroke();
                fill(0, 0, 0, 170);
                rect(0, 0, width, height);
                if (showSunny || showWind) {
                    drawSunlight1() //moon light
                }
                if (showFire) { //fire glows in the dark
                    floorGlow(width / 2 + 20, height - 190);
                    drawFire(width / 2 + 20, height - 200);
                    drawCampfire(width / 2 + 20, height - 195);
                    fireGlow(width / 2 + 20, height / 2 + 100);
                }
                drawMenu();
            }
            //orange view because it is sunset
            if (showSunset && !showCloudy && !showRain) {
                drawFog(); //orange fog
                noStroke();
                fill(250, 133, 45, 10);
                rect(0, 0, width, height);
                drawSunlight1()
                if (showFire) {
                    floorGlow(width / 2 + 20, height - 190);
                    drawFire(width / 2 + 20, height - 200);
                    drawCampfire(width / 2 + 20, height - 195);
                    fireGlow(width / 2 + 20, height / 2 + 100);
                }
            }

            //slightly darker than the day
            if (showDusk) {
                drawFog();
                noStroke();
                //light orange and dark fog
                fill(247, 95, 25, 30);
                rect(0, 0, width, height);
                fill(0, 0, 0, 70);
                rect(0, 0, width, height);
                if (showFire) {
                    floorGlow(width / 2 + 20, height - 190);
                    drawFire(width / 2 + 20, height - 200);
                    drawCampfire(width / 2 + 20, height - 195);
                    fireGlow(width / 2 + 20, height / 2 + 100);
                }
                drawMenu();
            }
            //also nighttime but no moonlight yet
            if (showNight) {
                drawFog();
                noStroke();
                fill(247, 95, 25, 30);
                rect(0, 0, width, height);
                fill(0, 0, 0, 170);
                rect(0, 0, width, height);
                if (showFire) {
                    floorGlow(width / 2 + 20, height - 190);
                    drawFire(width / 2 + 20, height - 200);
                    drawCampfire(width / 2 + 20, height - 195);
                    fireGlow(width / 2 + 20, height / 2 + 100);
                }
                drawMenu();
            }
            //darker than dusk but lighter than night -> almost daytime
            if (showPostNight) {
                drawFog();
                noStroke();
                fill(247, 95, 25, 30);
                rect(0, 0, width, height);
                fill(0, 0, 0, 170);
                rect(0, 0, width, height);
                if (showFire) {
                    floorGlow(width / 2 + 20, height - 190);
                    drawFire(width / 2 + 20, height - 200);
                    drawCampfire(width / 2 + 20, height - 195);
                    fireGlow(width / 2 + 20, height / 2 + 100);
                }
                drawMenu();
            }
            //darker than nightime but not completely daytime yet
            if (showDawn) {
                drawFog();
                noStroke();
                fill(247, 95, 25, 30);
                rect(0, 0, width, height);
                fill(0, 0, 0, 70);
                rect(0, 0, width, height);
                if (showFire) {
                    floorGlow(width / 2 + 20, height - 190);
                    drawFire(width / 2 + 20, height - 200);
                    drawCampfire(width / 2 + 20, height - 195);
                    fireGlow(width / 2 + 20, height / 2 + 100);
                }
                drawMenu();
            }
        }

        //beach
        if (showBeach) {
            beachDark = nightTime; //beachDark is nighttime
            beachDraw();
            if (!beachCharged && goldCoins >= 10) { //player is charged 10 coins to travel there while awake
                if (!isSleeping) {
                    goldCoins -= 10;
                }
                beachCharged = true;
            }
            if (showCloudy || showRain) {
                fill(10, 10, 10, 70);
                rect(0, 0, width, height);
            }

            if (nightTime) {
                noStroke();
                fill(0, 0, 0, 200);
                rect(0, 0, width, height);

                fishGlowDraw(); //green and orange fishes glow in the dark
                if (showSunny || showWind) {
                    sunBeam1();
                }
                drawMenu();
            }
            if (showSunset && !showCloudy && !showRain) {
                noStroke();
                fill(250, 133, 45, 60);
                rect(0, 0, width, height);
            }
            if (showDusk) {
                noStroke();
                fill(247, 95, 25, 30);
                rect(0, 0, width, height);
                fill(0, 0, 0, 100);
                rect(0, 0, width, height);
                fishGlowDraw();
                drawMenu();
            }
            if (showNight) {
                noStroke();
                fill(0, 0, 0, 170);
                rect(0, 0, width, height);
                if (showSunny || showWind) {
                    //moon
                    noStroke();
                    fill(255);
                    circle(width / 2 + 20, 50, 40);
                    circle(width / 2 + 20, 50, 40);
                    fill(255, 255, 255, 70);
                    circle(width / 2 + 20, 50, 65);
                    circle(width / 2 + 20, 50, 50);
                    fill(255, 255, 255, 50);
                    circle(width / 2 + 20, 50, 80);
                    sunBeam0001();
                }
                fishGlowDraw();
                drawMenu();
            }
            if (showPostNight) {
                noStroke();
                fill(0, 0, 0, 170);
                rect(0, 0, width, height);
                fishGlowDraw();
                drawMenu();
            }
            if (showDawn) {
                noStroke();
                fill(247, 95, 25, 30);
                rect(0, 0, width, height);
                fill(0, 0, 0, 70);
                rect(0, 0, width, height);
                fishGlowDraw();
                drawMenu();
            }
            if (showBucket) {
                bucketDip(); //bucket collecting water
            }
        }
        if (!showBeach) {
            //if player does not have enough coins to travel here,
            //they cannot leave camp
            beachCharged = false;
        }

        //forest
        if (showForest) {
            forestDraw();
            if (!forestCharged && goldCoins >= 30) { //player is charged 30 coins to travel here
                if (!isSleeping) {
                    goldCoins -= 30;
                }
                forestCharged = true;
            }
            if (showCloudy || showRain) {
                fill(10, 10, 10, 70);
                rect(0, 0, width, height);
            }
            forestDark = nightTime;
            if (nightTime) {
                drawFog();
                noStroke();
                fill(0, 0, 0, 130);
                rect(0, 0, width, height);
                if (showCloudy || showSunny) {
                    fireflyDraw();
                }
                drawMenu();
            }
            if (showSunset && !showCloudy && !showRain) {
                noStroke();
                fill(250, 133, 45, 10);
                rect(0, 0, width, height);
            }
            if (showDusk) {
                drawFog();
                noStroke();
                fill(247, 95, 25, 30);
                rect(0, 0, width, height);
                fill(0, 0, 0, 70);
                rect(0, 0, width, height);
                if (showCloudy || showSunny) {
                    fireflyDraw();
                }
                drawMenu();
            }
            if (showNight || showPostNight) {
                drawFog();
                noStroke();
                fill(0, 0, 0, 100);
                rect(0, 0, width, height);
                if (showCloudy || showSunny) {
                    fireflyDraw();
                }
                drawMenu();
            }
            if (showDawn) {
                drawFog();
                noStroke();
                fill(247, 95, 25, 30);
                rect(0, 0, width, height);
                fill(0, 0, 0, 30);
                rect(0, 0, width, height);
                drawMenu();
            }
        }
        if (!showForest) {
            //if player does not have enough coins to travel here,
            //they cannot leave camp
            forestCharged = false;
        }

        if (Dead) {
            showCamp = false;
            showBeach = false;
            showForest = false;
            showIsland = false;
            noStroke();
            fill(0);
            rect(0, 0, width, height);
            fill(255);
            textAlign(CENTER, CENTER);
            textSize(50);
            text("GAME OVER", width / 2 + 20, height / 3);
            textSize(40);
            if (energyLevel === 0) {
                text("You died from lack of sleep", width / 2 + 20, height / 3 + 100);
            }
            if (hungerLevel === 0) {
                text("You died from hunger", width / 2 + 20, height / 3 + 100);
            }
            if (thirstLevel === 0) {
                text("You died from dehydration", width / 2 + 20, height / 3 + 100);
            }
            text("Day " + dayCount, width / 2 + 20, height / 2 + 90);

            textSize(30);
            if (jessicaDied) {
                fill(255);
                text("Jessica status: Dead", width / 2 + 60, height / 2 + 170);
                fill(255, 0, 0);
                circle(width / 2 - 130, height / 2 + 220, 20);
            }
            else if (!jessicaDied) {
                fill(255);
                text("Jessica status: Alive", width / 2 + 60, height / 2 + 170);
                fill(0, 255, 0);
                circle(width / 2 - 130, height / 2 + 220, 20);

            }

            if (kevinDied) {
                fill(255);
                text("Kevin status: Dead", width / 2 + 53, height / 2 + 220);
                fill(255, 0, 0);
                circle(width / 2 - 130, height / 2 + 170, 20);
            }
            else if (kevinDied) {
                fill(255);
                text("Kevin status: Alive", width / 2 + 53, height / 2 + 220);
                fill(0, 255, 0);
                circle(width / 2 - 130, height / 2 + 170, 20);
            }

        }
    }
}

//mousePressed functions
function mousePressed() {
    //control over opening and closing the menus
    menuMousePressed();
    //the 3 arrows to camp, beach and forest only works while
    //the island overview is showing
    if (showIsland) {
        campMousePressed();
        beachMousePressed();
        forestMousePressed();
    }
    // if the island button in the menu is true and clicked, the player is shown
    // the island overview
    else if (!showIsland && showIslandButton) {
        if (dist(mouseX, mouseY, width / 2 + 20, 695) < 50) {
            showIsland = true;
            showCamp = false;
            showBeach = false;
            showForest = false;
        }
    }

    //camp -> fire, house and pot arrows
    if (showCamp) {
        houseMousePressed();
        fireMousePressed();
        potMousePressed();
    }
}

//keyPressed functions
function keyPressed() {
    menuKeyPressed(); //control over opening and closing the menus
    waterKeyPressed(); //collecting water
    jessicaKeyPressed(); //jessica trade
    kevinKeyPressed(); //kevin trade
    tradeKeyPressed(); //trading options

    if (keyCode === 32) { // island
        showIsland = true;
        showCamp = false;
        showBeach = false;
        showForest = false;
    }

    if (keyCode === 67) { // camp
        showIsland = false;
        showCamp = true;
        showBeach = false;
        showForest = false;
    }

    if (keyCode === 66) { //beach
        if (goldCoins > 0) {
            showBeach = true;
            showIsland = false;
            showCamp = false;
            showForest = false;
        }
        else if (goldCoins <= 0) {
            // if player does not have enough coins to travel,
            //player can only toggle between camp and island overview
            if (showCamp) {
                showBeach = false;
                showIsland = false;
                showCamp = true;
                showForest = false;
            }
            if (showIsland) {
                showBeach = false;
                showIsland = true;
                showCamp = false;
                showForest = false;
            }
        }

    }

    if (keyCode === 70) { //forest
        if (goldCoins > 29) {
            showForest = true;
            showIsland = false;
            showCamp = false;
            showBeach = false;
        }
        else if (goldCoins <= 29) {
            // if player does not have enough coins to travel,
            //player can only toggle between camp and island overview
            if (showCamp) {
                showBeach = false;
                showIsland = false;
                showCamp = true;
                showForest = false;
            }
            if (showBeach) {
                showBeach = true;
                showIsland = false;
                showCamp = false;
                showForest = false;
            }
            if (showIsland) {
                showBeach = false;
                showIsland = true;
                showCamp = false;
                showForest = false;
            }
        }
    }
}