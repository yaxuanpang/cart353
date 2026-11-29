let weatherState = 'SUNNY';

function weatherCycle() {
    if (weatherState === 'SUNNY') {
        showSunny = true;
        showWind = false;
    }
    if (weatherState === 'STORM') {
        showSunny = false;
        showWind = true;
    }
}
