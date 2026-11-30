let showSunny = false;
let showWind = false;
let showStormy = false;
let showRain = false;
let showCloudy = false;

let weatherState = 'SUNNY';
let weatherDay = -1; //day the weather was last rolled

// chance for each day: day 0, 1, 2, 3, 4, and day 5
// whatever is left over is windy
let sunnyChances = [95, 80, 50, 20, 5, 40];
let cloudyChances = [3, 15, 25, 45, 50, 30];

let rainTimer = 0;// when the rainy weather began
let startDelay = 0; //how long it stays only cloudy before the rain starts
let stopDelay = 0;// how long the rain lasts

function weatherCycle() {
    showSunny = false;
    showWind = false;
    showStormy = false;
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
        let t = millis() - rainTimer; // time since the rainy weather began
        if (t > startDelay && t < startDelay + stopDelay) {
            showRain = true; // rains from startDelay until startDelay + stopDelay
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
    }
}