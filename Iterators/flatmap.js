const myIterator = Iterator.from([2,3,4,5,6]);

let flatiterator = myIterator.flatMap(x => [x , x * 10 ]);

let text = " " ;
for( const x of flatiterator){
    text += x + "\n";
}
console.log(text);