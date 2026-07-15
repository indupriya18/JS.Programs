const myIterator = Iterator.from([2,4,5,6,710,23]);

let filterediterator = myIterator.filter(x => x > 18);

let text = " "
for(const x of filterediterator){
    text += x ;
}

console.log(text);