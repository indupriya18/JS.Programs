function divide( a, b){
    if (b === 0){
    console.error("Error: number cannot be divided by the zero");
    return
    }
    return a / b;
}
console.log(divide(10 , 0));
