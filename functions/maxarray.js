function maxarray(arr){
    let max =  arr[0];
    for (let i = 1 ; i < arr.length ; i++){
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}
console.log(maxarray([1,2,3,10,5,6,7]));