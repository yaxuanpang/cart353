//main areas of the game
let showIsland = true;
let showCamp = false;
let showBeach = false;
let showForest = false;

//charge coins to travel here
let beachCharged = false;
let forestCharged = false;

//intro to game
let gameStart = true;
let started = false;

// win/lose
let dead = false;
let won = false;

//music and sound effects
// general
let music;
let clickSound;
let thudSound;

// camp
let startFireSound;
let fireCracklingSound;
let dayForestSound;
let nightForestSound;
let softWindSound;

// beach
let waveSound;
let underwaterSound;
let bucketSound;
let netSound;

// forest
let dayTreeSound;
let nightTreeSound;
let rustleSound;
let hitSound;

// windy
let harshWindSound;
let rainSound;
let softRainSound;

// intro
let boatHitSound;
let waterSound;

// boat hits the island
let boatHit = false;

//preloading sounds
function preload() {
    soundFormats('mp3');
    music = loadSound('assets/sounds/music.mp3');

    clickSound = loadSound('assets/sounds/click.mp3');

    startFireSound = loadSound('assets/sounds/camp/light_fire.mp3');
    fireCracklingSound = loadSound('assets/sounds/camp/crackling_fire.mp3');
    thudSound = loadSound('assets/sounds/camp/thud.mp3');
    dayForestSound = loadSound('assets/sounds/forest/day_forest.mp3');
    nightForestSound = loadSound('assets/sounds/forest/night_forest.mp3');
    softWindSound = loadSound('assets/sounds/soft_wind.mp3');

    waveSound = loadSound('assets/sounds/beach/beach_wave.mp3');
    underwaterSound = loadSound('assets/sounds/beach/underwater.mp3');
    bucketSound = loadSound('assets/sounds/beach/bucket_splash.mp3');
    netSound = loadSound('assets/sounds/beach/net_splash.mp3');


    dayTreeSound = loadSound('assets/sounds/forest/day_forest.mp3');
    nightTreeSound = loadSound('assets/sounds/forest/night_forest.mp3');
    rustleSound = loadSound('assets/sounds/soft_wind.mp3');
    hitSound = loadSound('assets/sounds/forest/hit_wood.mp3');

    harshWindSound = loadSound('assets/sounds/windy/harsh_wind.mp3');
    rainSound = loadSound('assets/sounds/raining/heavy_rain.mp3');
    softRainSound = loadSound('assets/sounds/raining/soft_rain_ambience.mp3');

    boatHitSound = loadSound('assets/sounds/boat_hit.mp3');
    waterSound = loadSound('assets/sounds/intro_water.mp3');
}

//setup, angle in degrees
function setup() {
    createCanvas(1500, 750); //canvas size
    angleMode(DEGREES); //angle is in degrees
    frameRate(30); //frame rate

    //setup from camp, beach and forest
    campSetup();
    beachSetup();
    forestSetup();

    rainSetup(); //rain
}
// before start of intro
function draw() {
    if (!started) {
        islandX = 1800;
        backgroundX = 300;
        background(66, 161, 255);
        skyBackground();
        oceanWater();
        drawBoat();
        islandSide();
        backWater();
        drawStartSun();

        fill(252, 213, 121, 50);
        rect(0, 0, width, height);

        strokeWeight(5);
        stroke(153, 98, 31);
        fill(176, 114, 39);
        rect(width / 2 - 30, height / 2, 200, 50, 10);
        textAlign(CENTER, CENTER);
        textSize(20);
        noStroke();
        fill(255, 255, 255, 50);
        rect(width / 2 - 27, height / 2 + 3, 195, 25, 5);
        fill(255);
        text("Start Game", width / 2 + 70, height / 2 + 25);
    }

    // if clicked on start --> intro starts
    else if (started) {
        if (gameStart) {
            if (boatX < 1140) {
                boatX += boatSpeed;
                if (!waterSound.isPlaying()) {
                    waterSound.setVolume(0.2);
                    waterSound.play();
                }
            }
            else {
                if (!boatHit) {
                    boatHitSound.setVolume(0.4);
                    boatHitSound.play();
                    boatHit = true;
                }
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
        // if intro is finished, main game starts
        else if (!gameStart) {
            if (!music.isPlaying()) {
                music.setVolume(0.1);
                music.loop();
            }
            campSounds();
            beachSounds();
            forestSounds();

            // if player is not dead or has not won yet
            if (!dead && !won) {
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
            if (!won && (energyLevel <= 0 || hungerLevel <= 0 || thirstLevel <= 0)) {
                dead = true;
            } // if energy, hunger or thirst is at 0, the player is dead
            //island overview
            if (showIsland) {
                if (!music.isPlaying()) {
                    music.setVolume(0.5);
                    music.loop();
                }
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
                if (showCloudy || showRain) { // overcast from cloudy weather
                    fill(10, 10, 10, 70);
                    rect(0, 0, width, height);
                }

                if (nightTime) { //darker sky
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

            // if on day 14 at noon player is not dead, they win
            if (dayCount === 14 && showNoon && !dead) {
                won = true;
            }
            if (won) {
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

                // win message
                text("YOU WIN!", width / 2 + 20, height / 3);
                textSize(40);
                text("Congratulations! You survived!", width / 2 + 20, height / 3 + 100);
                text("Day: 14", width / 2 + 20, height / 2 + 90);
                textSize(30);

                //NPCs alive or dead
                if (jessicaDied) {
                    fill(255);
                    text("Jessica status: dead", width / 2 + 60, height / 2 + 170);
                    fill(255, 0, 0);
                    circle(width / 2 - 130, height / 2 + 170, 20);
                }
                else if (!jessicaDied) {
                    fill(255);
                    text("Jessica status: Alive", width / 2 + 60, height / 2 + 170);
                    fill(0, 255, 0);
                    circle(width / 2 - 130, height / 2 + 170, 20);

                }

                if (kevinDied) {
                    fill(255);
                    text("Kevin status: dead", width / 2 + 53, height / 2 + 220);
                    fill(255, 0, 0);
                    circle(width / 2 - 130, height / 2 + 220, 20);
                }
                else if (!kevinDied) {
                    fill(255);
                    text("Kevin status: Alive", width / 2 + 53, height / 2 + 220);
                    fill(0, 255, 0);
                    circle(width / 2 - 130, height / 2 + 220, 20);
                }
            }

            //if player is dead
            if (dead) {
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

                // lose message
                text("GAME OVER", width / 2 + 20, height / 3);
                textSize(40);

                // what player died from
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

                // NPCs alive or dead
                textSize(30);
                if (jessicaDied) {
                    fill(255);
                    text("Jessica status: dead", width / 2 + 60, height / 2 + 170);
                    fill(255, 0, 0);
                    circle(width / 2 - 130, height / 2 + 170, 20);
                }
                else if (!jessicaDied) {
                    fill(255);
                    text("Jessica status: Alive", width / 2 + 60, height / 2 + 170);
                    fill(0, 255, 0);
                    circle(width / 2 - 130, height / 2 + 170, 20);
                }
                if (kevinDied) {
                    fill(255);
                    text("Kevin status: dead", width / 2 + 53, height / 2 + 220);
                    fill(255, 0, 0);
                    circle(width / 2 - 130, height / 2 + 220, 20);
                }
                else if (!kevinDied) {
                    fill(255);
                    text("Kevin status: Alive", width / 2 + 53, height / 2 + 220);
                    fill(0, 255, 0);
                    circle(width / 2 - 130, height / 2 + 220, 20);
                }
            }
        }
    }
}

//mousePressed functions
function mousePressed() {
    if (!started) {
        let clickedStartButton =
            mouseX >= width / 2 - 30 && mouseX <= width / 2 + 170 &&
            mouseY >= height / 2 && mouseY <= height / 2 + 50;
        if (clickedStartButton) {
            userStartAudio();
            started = true;
        }
        return;
    }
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
            if (!clickSound.isPlaying()) {
                clickSound.setVolume(0.3);
                clickSound.play();
            }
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
        if (goldCoins > 9 || isSleeping) {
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
        if (goldCoins > 29 || isSleeping) {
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