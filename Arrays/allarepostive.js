function allarepositiveArr(arr){
    return arr.every(num => num > 0);
}
const data = [ 2,3,4,5,-7,78];
console.log(allarepositiveArr(data));