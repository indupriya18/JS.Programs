function largestNumInArr(arr) {
    let max = arr[0];
    for (let index = 1; index < arr.length; index++) {
        if (arr[index] > max) {
            max = arr[index];
        }
    }
    return max;
}

const data = [10, 34, 56, 78, 11, 9, 9, 11];
console.log(largestNumInArr(data)); // 78
