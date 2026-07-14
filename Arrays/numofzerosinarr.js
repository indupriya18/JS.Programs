function countZerosinArr(arr){
    let count = 0;
    for( let index = 0 ; index < arr.length ; index++){
        if (arr[index]===0){
            count++;
        }
    }
    return count;

}
const data = [20,0,0,0,6,7,8,0,0,0];
console.log(countZerosinArr(data));