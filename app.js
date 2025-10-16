let red = document.getElementById("red");
let green = document.getElementById("green");
let yellow = document.getElementById("yellow");
function lights() {
    red.style.opacity = "0.3";
    green.style.opacity = "0.3";
    yellow.style.opacity = "0.3";


    setTimeout(function () {
        red.style.opacity = "1";
    }, 0);

    setTimeout(function () {
        red.style.opacity = "0.3";
        green.style.opacity = "1";
    }, 2000);

    setTimeout(function () {
        green.style.opacity = "0.3";
        yellow.style.opacity = "1";
    }, 4000);
}

lights();
setInterval(lights, 6000);

let car = document.getElementById("car");
let move = 0;
let interval = setInterval(carMove, 10);
let moving = true;
let maxmove = 900;
function carMove() {
    move++;
    car.style.left = move + "px";
    if (move >= maxmove) {
        if (red.style.opacity === "1") {
            clearInterval(interval); 
            moving = false;
            alert("You are not follow the signal pay challan!");
        } else {
            clearInterval(interval); 
            moving = false;
            alert("You are follow the signal!");
        }
    }
}

    car.addEventListener("click", function () {
        if (moving) {
            clearInterval(interval);
            moving = false;
        } else {
            interval = setInterval(carMove, 10);
            moving = true;
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.code === "Space") {
            if (moving) {
                clearInterval(interval);
                moving = false;
            } else {
                interval = setInterval(carMove, 10);
                moving = true;
            }
        }
    });
