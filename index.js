function uip() {
    uip = document.getElementById("us-ip").value;
    console.log(uip);
}

function rand() {
    cmip = Math.floor((Math.random() * 100) % 3);
    console.log(cmip);
}

function uacip() {
    if (uip == cmip) {
        console.log("Draw");
    } else if (uip == 0 && cmip == 2) {
        console.log("You Win");
    } else if (uip == 1 && cmip == 0) {
        console.log("You Win");
    } else if (uip == 2 && cmip == 1) {
        console.log("You Win");
    } else {
        console.log("You Lose");
    }
    
}

function play() {
    uip = document.getElementById("us-ip").value;
    console.log(uip);

    cmip = Math.floor((Math.random() * 100) % 3);
    console.log(cmip);

    if (uip == cmip) {
        console.log("Draw");
    } else if (uip == 0 && cmip == 2) {
        console.log("You Win");
    } else if (uip == 1 && cmip == 0) {
        console.log("You Win");
    } else if (uip == 2 && cmip == 1) {
        console.log("You Win");
    } else {
        console.log("You Lose");
    }
}