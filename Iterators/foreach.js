const myIterator = Iterator.from([2345678]);

let text = " ";
myIterator.forEach(x => text += x + "\n");

console.log(text);