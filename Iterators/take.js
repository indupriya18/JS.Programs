const myIterator = Iterator.from([11,3,4,5,6,77,8]);

const fivenum = myIterator.take(5);

let text  = " ";
for (const x of fivenum){
    text += x + " \n";
}
console.log(text);