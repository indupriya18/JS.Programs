function sortArr(arr){
    for (let i = 0 ; i < arr.length ; i++){
        for (let j = i + 1 ; j < arr.length ; j++ ){
            if (arr[i] > arr [j]){
                const temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp ;
            }
        }

    }
    return arr;

}
const data = [23,67,89,9,5,45];
console.log(sortArr(data));