function removeduplicatesArr(arr){
    const set = new Set(arr);
    return set;

}

const data = [2,3,4,4,5,6,6,7,7];
console.log(removeduplicatesArr(data));