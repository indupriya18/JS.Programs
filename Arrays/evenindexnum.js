function evenindexnum(arr){
    numbersarr = [];
    for ( let index = 0; index < arr.length; index++){
        if (index % 2 === 0){
            numbersarr.push(arr[index]);
        }
    }
     return numbersarr;
}
const data = [1,2,3,4,5,6,7,8,9,10];
console.log(evenindexnum(data));