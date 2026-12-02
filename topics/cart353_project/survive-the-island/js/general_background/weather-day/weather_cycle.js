let showSunny = false;
let showWind = false;
let showRain = false;
let showCloudy = false;

let weatherState;
let weatherDay = -1; //day the weather was last rolled

// chance for each day: day 0, 1, 2, 3, 4, and day 5
// whatever is left over is windy
let sunnyChances = [95, 80, 50, 20, 5, 40];
let cloudyChances = [3, 15, 25, 45, 50, 30];

let rainTimer = 0;// when the rainy weather began
let startDelay = 0; //how long it stays only cloudy before the rain starts
let stopDelay = 0;// how long the rain lasts

let isRaining = false;
let rainAgain = false;

let removeResource = false;
let addWaterTimer = 0;
let windTimer = 0;

function weatherCycle() {
    showSunny = false;
    showWind = false;
    showRain = false;
    showCloudy = false;

    if (weatherState === 'SUNNY') {
        showSunny = true;
    }
    else if (weatherState === 'CLOUDY') {
        showCloudy = true;
    }
    else if (weatherState === 'RAIN') {
        showCloudy = true;

        if (!isRaining) {
            if (rainAgain && millis() - rainTimer > startDelay) {
                isRaining = true;
                rainTimer = millis();
                stopDelay = random(15000, 30000);
                addWaterTimer = millis();
            }
        }
        else {
            showRain = true;
            if (!rainSound.isPlaying()) {
                rainSound.setVolume(0.2);
                rainSound.loop();
            }
            if (!softRainSound.isPlaying()) {
                softRainSound.setVolume(0.4);
                softRainSound.loop();
            }
            if (!showRain) {
                if (rainSound.isPlaying()) {
                    rainSound.stop();
                }
                if (softRainSound.isPlaying()) {
                    softRainSound.stop();
                }
            }
            if (millis() - addWaterTimer > 2000) {
                addWaterTimer = millis();
                potCollectedWater = potCollectedWater + 1;
                if (potCollectedWood > 0) {
                    potCollectedWood = potCollectedWood - 1;
                }
                else {
                    potCollectedWood = 0;
                }
            }
            if (millis() - rainTimer > stopDelay) {
                isRaining = false;
                rainTimer = millis();
                startDelay = random(3000, 5000);
                rainAgain = random(1) < 0.5;
            }
        }
    }
    else if (weatherState === 'WINDY') {
        showWind = true;
        if (!harshWindSound.isPlaying()) {
            harshWindSound.setVolume(0.2);
            harshWindSound.loop();
        }
        if (millis() - windTimer > 50000) { // every 50 seconds it takes out a random amount again (3 times a day)
            windTimer = millis();
            if (!removeResource) {
                let removeFish = round(random(0, 3));
                potCollectedFish = potCollectedFish - removeFish;
                if (potCollectedFish < 0) {
                    potCollectedFish = 0;
                }

                let removeWood = round(random(0, 5));
                potCollectedWood = potCollectedWood - removeWood;
                if (potCollectedWood < 0) {
                    potCollectedWood = 0;
                }

                let removeWater = round(random(0, 6));
                potCollectedWater = potCollectedWater - removeWater;
                if (potCollectedWater < 0) {
                    potCollectedWater = 0;
                }

                removeResource = true;
            }
        }
    }
}

function dailyWeather() {
    if (weatherDay === dayCount) return;
    weatherDay = dayCount;

    let d = min(dayCount, 5);
    let roll = random(100);

    if (roll < sunnyChances[d]) {
        weatherState = 'SUNNY';
    }
    else if (roll < sunnyChances[d] + cloudyChances[d]) {
        weatherState = 'CLOUDY';
    }
    else {
        weatherState = 'WINDY';
    }

    if (weatherState === 'CLOUDY' && random(1) < 0.7) {
        weatherState = 'RAIN';
        rainTimer = millis();
        startDelay = random(3000, 10000);
        stopDelay = random(5000, 30000);
        isRaining = false;
        rainAgain = true;
    }
}