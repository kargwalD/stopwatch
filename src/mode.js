// ...removed duplicate window.onload block...
window.addEventListener('DOMContentLoaded', function () {
    var buttonMode = document.getElementById('button-mode');
    var buttonCurrentMode = document.getElementById('button-current-mode');
    var buttonLight = document.getElementById('button-light');
    var displayCase = document.querySelector('.stopwatch-row');
    var current = 1;

    buttonMode.onclick = function () {
        switch (current % 4) {
            case 0:
                buttonCurrentMode.innerHTML = "TIME";
                break;
            case 1:
                buttonCurrentMode.innerHTML = "WT";
                break;
            case 2:
                buttonCurrentMode.innerHTML = "TMR";
                break;
            case 3:
                buttonCurrentMode.innerHTML = "STW";
                break;
            default:
                buttonCurrentMode.innerHTML = "???";
        }
        current++;
    }

    buttonLight.onclick = function () {
        if (!displayCase) return;
        var originalBg = displayCase.style.backgroundColor;
        displayCase.style.backgroundColor = '#ffb347'; // dull orange
        setTimeout(function () {
            displayCase.style.backgroundColor = '';
        }, 1500);
    }
});