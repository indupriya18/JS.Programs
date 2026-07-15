const myIterator = Iterator.from([2,3,4,5,6,7]);

const mappediterator = myIterator.map(x => x * 2);

let text =  " ";
for(const x of mappediterator){
    text += x + "\n";
}
console.log(text)