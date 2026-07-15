const myIterator = Iterator.from([11,2,3,4,5,6,7]);

const firstfive = myIterator.drop(5 );

let text= " ";
for (const x of firstfive){
    text +=  x 
}

console.log(text);