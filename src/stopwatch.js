  
window.addEventListener('DOMContentLoaded', function () {
  var minutes = 0;
  var seconds = 0;
  var tens = 0;
  var appendMinutes = document.getElementById("minutes");
  var appendSeconds = document.getElementById("seconds");
  var appendTens = document.getElementById("tens");
  var buttonStartStop = document.getElementById('button-search');
  var buttonReset = document.getElementById('button-adjust');
  var Interval;
  var running = false; // track if timer is running
  var hideMilliseconds = false;
  var hourCount = 0;

  function updateDisplay() {
    appendMinutes.innerHTML = minutes < 10 ? "0" + minutes : minutes;
    appendSeconds.innerHTML = seconds < 10 ? "0" + seconds : seconds;
    if (!hideMilliseconds) {
      appendTens.innerHTML = tens < 10 ? "0" + tens : tens;
      appendTens.style.display = "inline";
    } else {
      appendTens.style.display = "none";
    }
  }

  buttonStartStop.onclick = function () {
    if (!running) {
      // Start the timer
      Interval = setInterval(startTimer, 10);
      running = true;
    } else {
      // Stop the timer
      clearInterval(Interval);
      running = false;
    }
  };

  buttonReset.onclick = function () {
    clearInterval(Interval);
    minutes = 0;
    seconds = 0;
    tens = 0;
    running = false;
    hideMilliseconds = false;
    hourCount = 0;
    updateDisplay();
  }

  function startTimer() {
    if (!hideMilliseconds) {
      tens++;
      if (tens > 99) {
        tens = 0;
        seconds++;
      }
      if (seconds > 59) {
        seconds = 0;
        minutes++;
      }
      if (minutes > 59) {
        minutes = 0;
        hourCount++;
        // Hide milliseconds after 1 hour
        hideMilliseconds = true;
      }
    } else {
      seconds++;
      if (seconds > 59) {
        seconds = 0;
        minutes++;
      }
      if (minutes > 59) {
        minutes = 0;
      }
    }
    updateDisplay();
  }

  // Initialize display
  updateDisplay();
});