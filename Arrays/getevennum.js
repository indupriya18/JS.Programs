function getevennum(arr){
    const evennumArr = [];
    for (let index = 0; index < arr.length; index++){
        if (arr[index] % 2 == 0) {
            evennumArr.push(arr[index]);
        }
    }
    return evennumArr;
}
const data = [2,4,5,6,7,8,9];
console.log(getevennum(data));