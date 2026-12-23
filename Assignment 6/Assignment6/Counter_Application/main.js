
let count = 0;

const counter = document.getElementById("counter");

const increment = document.getElementById("increment");
const decrement = document.getElementById("decrement");
const reset = document.getElementById("reset");

// Function to update counter
function updateCounter() {

    counter.innerText = count;

    if (count > 0) {
        counter.style.color = "green";
    }
    else if (count < 0) {
        counter.style.color = "red";
    }
    else {
        counter.style.color = "black";
    }
}

// Increment button
increment.addEventListener("click", function() {
    count++;
    updateCounter();
});

// Decrement button
decrement.addEventListener("click", function() {
    count--;
    updateCounter();
});

// Reset button
reset.addEventListener("click", function() {
    count = 0;
    updateCounter();
});
