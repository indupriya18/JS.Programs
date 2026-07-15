const myIterator = Iterator.from([1,2,3,4]);

let text = " ";
for( const x of myIterator){
    text += x;
}
console.log(text);