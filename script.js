let remainingTime = 0;
let countdownInterval = null;
let isRunning = false;

const display = document.getElementById('timer-display');
const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('pause');
const resetBtn = document.getElementById('reset');

//format time in hh:mm:ss

function formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const seconds = totalSeconds % 60;
    const totalMinutes = Math.floor(totalSeconds / 60);
    const minutes = totalMinutes % 60;
    const hours = Math.floor(totalMinutes / 60);
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

//function to update display

function updateDisplay() {
    display.textContent = formatTime(remainingTime);
}

// read input   
function getInputTime() {
    const hours = Number(document.getElementById('hours').value) || 0;
    const minutes = Number(document.getElementById('minutes').value) || 0;
    const seconds = Number(document.getElementById('seconds').value) || 0;

    remainingTime = (hours * 60 * 60 * 1000) + (minutes * 60 * 1000) + (seconds * 1000);
    updateDisplay();
}

//button event listeners
function startTimer() {
    if ( isRunning || remainingTime <= 0 ) return;

    isRunning = true;

    startBtn.textContent = 'Running...';
    countdownInterval = setInterval (() => {

        remainingTime -= 1000;

        if (remainingTime <= 0) {
            remainingTime = 0;
            clearInterval(countdownInterval);
            isRunning = false;
            startBtn.textContent = 'Start';
        }

        updateDisplay();
    }, 1000);
}


function pauseTimer() {
    if (!isRunning) return;
    isRunning = false;
    clearInterval(countdownInterval);
    startBtn.textContent = 'Resume';
    

}

function resetTimer() {
    clearInterval(countdownInterval);
    isRunning = false;
    remainingTime = 0;
    updateDisplay();
    startBtn.textContent = 'Start';
}
    
startBtn.addEventListener("click", () => {
    if (remainingTime === 0) getInputTime();
    startTimer();
});


updateDisplay();


console.log("start");

setTimeout(() => {
    console.log("async is finished");
}, 3000);
console.log ("end");