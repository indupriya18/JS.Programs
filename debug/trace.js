function first() {
    second();
}

function second() {
    third();
}

function third() {
    console.trace("Function Call Stack");
}

first();