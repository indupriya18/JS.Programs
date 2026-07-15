function myFunc(num , Total){
    return num + Total;
}
const myIterator = Iterator.from([20,45,700]);

let result = myIterator.reduce(myFunc);

console.log(result);