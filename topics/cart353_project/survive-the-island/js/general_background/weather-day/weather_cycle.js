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
            }
        }
        else {
            showRain = true;
            if (millis() - rainTimer > stopDelay) {
                isRaining = false;
                rainTimer = millis();
                startDelay = random(3000, 10000);
                rainAgain = random(1) < 0.5;
            }
        }
    }
    else if (weatherState === 'WINDY') {
        showWind = true;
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