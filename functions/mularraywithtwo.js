function multiplyarrwithtwo(arr){
    for (let i = 0 ; i < arr.length ; i++){
        arr[i] = arr[i] * 2;
    }
    return arr;
}
const numbers = [1,2,3,4,5];
console.log(multiplyarrwithtwo(numbers));