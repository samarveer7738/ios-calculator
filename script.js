
let display = document.getElementById("display");


let sound = new Audio("click.mp3");
sound.volume = 0.3; 


function playSound() {
    sound.currentTime = 0; 
    sound.play();
}


function append(value) {
    playSound();
    display.value += value;
}


function clearDisplay() {
    playSound();
    display.value = "";
}


function calculate() {
    playSound();

    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}