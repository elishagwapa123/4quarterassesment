var currentTime = 0;

var TIMER = ;

function updateTime() {
    currentTime += 0.1;
    currentTime = Number(currentTime.toFixed(2));
    document.getElementById("time").innerText = currentTime;
}

function startTimer() {
    if (time == undefined) {
    timer = setInterval(
        () => updateTime();
        10
    )
    }
}

function stopTimer() {
    clearInterval(timer);
    timer = null;
}